#!/usr/bin/env python3

import argparse
import sys
import threading
from pathlib import Path

import frida

PROJECT = Path(__file__).resolve().parent.parent
SCRIPT = PROJECT / "scripts" / "emulator_audit.js"

parser = argparse.ArgumentParser(
    description="Android Root & Runtime Assessment"
)
parser.add_argument(
    "--device",
    default="emulator-5556",
    help="Frida device ID (default: emulator-5556)"
)
parser.add_argument(
    "--package",
    default="com.android.settings",
    help="Authorized Android application package"
)
args = parser.parse_args()

received = threading.Event()
report_data = {}
errors = []

def on_message(message, data):
    if message.get("type") == "send":
        payload = message.get("payload", {})
        if payload.get("type") == "android-root-audit":
            report_data.update(payload.get("report", {}))
            received.set()

    elif message.get("type") == "error":
        errors.append(message.get("stack", str(message)))
        received.set()

def main():
    if not SCRIPT.is_file():
        raise FileNotFoundError(f"Audit script not found: {SCRIPT}")

    compiler = frida.Compiler()
    bundle = compiler.build(
        "scripts/emulator_audit.js",
        project_root=str(PROJECT)
    )

    device = frida.get_device(args.device, timeout=10)

    print(f"Device: {args.device}")
    print(f"Target: {args.package}")
    print("Mode: console-only assessment")

    pid = device.spawn([args.package])
    session = None
    resumed = False

    try:
        session = device.attach(pid)
        script = session.create_script(bundle)
        script.on("message", on_message)
        script.load()
        device.resume(pid)
        resumed = True

        if not received.wait(30):
            raise TimeoutError("Timed out waiting for the audit result.")

        if errors:
            raise RuntimeError("\n".join(errors))

        if not report_data:
            raise RuntimeError("No audit result was received.")

        print("\nResults displayed only; no report file saved.")

    finally:
        if session is not None:
            session.detach()
        if not resumed:
            try:
                device.kill(pid)
            except Exception:
                pass

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Assessment failed: {exc}", file=sys.stderr)
        sys.exit(1)
