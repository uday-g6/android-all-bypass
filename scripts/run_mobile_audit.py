#!/usr/bin/env python3
import argparse
import json
import sys
import subprocess
from pathlib import Path

import frida

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"

MODULES = {
    "full": "full_audit.js",
    "root": "root/root_assessment.js",
    "emulator": "emulator/emulator_assessment.js",
    "ssl": "ssl/ssl_assessment.js",
    "instrumentation": "instrumentation/instrumentation_assessment.js",
    "debugger": "debugger/debugger_assessment.js",
    "integrity": "integrity/integrity_assessment.js",
    "platform": "platform/platform_assessment.js",
    "application": "application/application_assessment.js",
    "authentication": "authentication/authentication_assessment.js",
}

parser = argparse.ArgumentParser(
    description="Android Mobile Security Toolkit v2.0.0"
)
parser.add_argument(
    "--module",
    choices=MODULES,
    default="full",
    help="Assessment module to run"
)
parser.add_argument(
    "--package",
    help="Package name of the test app already running in the emulator"
)
parser.add_argument(
    "--device",
    help="Emulator serial, for example emulator-5554"
)
parser.add_argument(
    "--list",
    action="store_true",
    help="List available assessment modules"
)
args = parser.parse_args()

if args.list:
    print("Available assessment modules:")
    for name in MODULES:
        print(" -", name)
    sys.exit(0)

if not args.package:
    parser.error("--package is required unless --list is used")

try:
    manager = frida.get_device_manager()
    devices = [
        d for d in manager.enumerate_devices()
        if d.id.startswith("emulator-")
    ]

    if args.device:
        matches = [d for d in devices if d.id == args.device]
    else:
        matches = devices

    if len(matches) != 1:
        print("Expected exactly one matching Android emulator.")
        print("Available emulators:")
        for device in devices:
            print(f" - {device.id} ({device.name})")
        print("Use --device to select one emulator.")
        sys.exit(1)

    device = matches[0]
    pid_result = subprocess.run(
        ["adb", "-s", device.id, "shell", "pidof", args.package],
        capture_output=True,
        text=True,
        check=False
    )

    if pid_result.returncode != 0 or not pid_result.stdout.strip():
        print("Target app is not running. Open it in the emulator first.")
        sys.exit(1)

    process_pid = int(pid_result.stdout.split()[0])

    entrypoint = SCRIPTS / MODULES[args.module]
    compiler = frida.Compiler()
    bundle = compiler.build(
        str(entrypoint),
        project_root=str(SCRIPTS)
    )

    print(f"Toolkit: v2.0.0")
    print(f"Device: {device.id}")
    print(f"Package: {args.package}")
    print(f"Module: {args.module}")
    print("Attaching to running app...")

    print(f"Process PID: {process_pid}")
    session = device.attach(process_pid)
    script = session.create_script(bundle)

    def on_message(message, data):
        if message["type"] == "send":
            print(json.dumps(message.get("payload"), indent=2))
        elif message["type"] == "error":
            print("FRIDA ERROR:")
            print(message.get("stack", message))

    script.on("message", on_message)
    script.load()

    print("\nAudit loaded. Keep the app open.")
    print("Press Ctrl+C to stop. No report files are created.")

    try:
        input()
    except KeyboardInterrupt:
        pass
    finally:
        script.unload()
        session.detach()
        print("\nAudit stopped.")

except frida.ProcessNotFoundError:
    print("Target app is not running. Open it in the emulator first.")
    sys.exit(1)
except Exception as error:
    print(f"Audit runner error: {error}")
    sys.exit(1)
