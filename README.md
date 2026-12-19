# Android Root & Runtime Audit

**Version:** 1.1.0  
**Framework:** Frida  
**Language:** JavaScript  
**Purpose:** Read-only Android security assessment for devices and applications you own or are authorized to test.

## What this project does

The script collects runtime indicators that may be relevant when assessing Android root status and device configuration. It prints a readable console report, emits a JSON summary, and sends the report to the Frida host using `send()`.

It checks:

- Android build fingerprint, tags, type, manufacturer, model, device and brand
- Selected Android system properties related to debug and verified-boot state
- Visibility of common root-manager package names
- Common root-related file paths
- Java runtime information
- A small set of known Frida-related thread names

## What this project does not do

- It does not root a device.
- It does not bypass or hide root.
- It does not disable an application's security checks.
- It does not defeat Play Integrity, hardware-backed attestation, SELinux, or bootloader protections.
- It does not prove that a device is rooted or clean.

## Project layout

```text
android-root-audit/
├── scripts/
│   └── android_root_audit.js
├── docs/
│   └── METHODOLOGY.md
└── README.md
```

## Requirements

- A test Android device or emulator
- Frida installed on the workstation
- A compatible Frida server or Gadget setup
- Authorization to instrument the target application

## Run

Save the script at `scripts/android_root_audit.js`, then run:

```bash
frida -U -f com.example.testapp -l scripts/android_root_audit.js
```

Replace `com.example.testapp` with the package name of your own test app or an application you are authorized to assess.

## Result meanings

| Status | Meaning |
|---|---|
| `FOUND` | The specific indicator was observed. |
| `NOT_FOUND` | The check ran, but that indicator was not observed. |
| `UNKNOWN` | The check could not determine the result. |

**Important:** `NOT_FOUND` does not mean the device is definitely unrooted. Android package-visibility restrictions, SELinux, filesystem permissions, vendor changes, and root-hiding mechanisms can affect results. A package lookup failure is therefore reported as `UNKNOWN`, not as a clean result.

## JSON output

The script prints a JSON summary and sends a Frida message with:

```javascript
{
  type: "android-root-audit",
  report: {
    // summary and individual results
  }
}
```

A host-side Frida client can receive this message with its message callback.

## Safe testing workflow

1. Use a dedicated test device or emulator.
2. Record Android version, build number, device model and Frida version.
3. Run the audit against an app you control or are authorized to test.
4. Save the console output and JSON report with the test evidence.
5. Validate important findings independently; do not treat a single indicator as conclusive.

## Limitations

This is a lightweight Java-layer audit, not a full forensic scanner. It does not inspect every native library, kernel interface, mount namespace, SELinux policy, hardware-backed attestation result, or vendor-specific root implementation. Frida thread names are only weak indicators and can be absent or changed.

## Legal and ethical use

Only test devices and applications you own or have explicit permission to assess. Follow the applicable program scope and rules of engagement.
