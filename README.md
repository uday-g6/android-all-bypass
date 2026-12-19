<div align="center">

# Android Root & Runtime Audit

### A lightweight, read-only Android runtime assessment toolkit powered by Frida.

<p>
  <img src="https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android">
  <img src="https://img.shields.io/badge/Runtime-Frida-4B8BBE?style=for-the-badge" alt="Frida">
  <img src="https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Version-1.2.0-64748b?style=for-the-badge" alt="Version 1.2.0">
</p>

<p>
  <strong>Observe device configuration. Correlate runtime indicators. Document findings.</strong>
</p>

[Overview](#-overview) ·
[Features](#-assessment-coverage) ·
[Installation](#-getting-started) ·
[Usage](#-usage) ·
[Methodology](docs/METHODOLOGY.md) ·
[Security & Ethics](#-security--ethical-use)

</div>

---

## 🔎 Overview

**Android Root & Runtime Audit** is a Frida-based JavaScript utility for collecting selected Android build, system, package-visibility, filesystem, and runtime indicators during an authorized security assessment.

The project displays individual check results and a numerical summary directly in the terminal. It does not save report files. A Frida host client receives the assessment data internally through a message event. It is intended for security researchers, mobile application testers, and Android developers who need a lightweight starting point for device-state investigation.

> **Read-only by design:** this project observes selected indicators. It does not modify device state, root a device, conceal instrumentation, or bypass application protections.

## ✨ Assessment coverage

| Area | What is inspected |
|---|---|
| Build metadata | Fingerprint, build tags, build type, manufacturer, model, device and brand |
| System properties | Selected debug, secure-build, verified-boot and bootloader-state properties |
| Root-manager visibility | Visibility checks for a small set of known root-management package identifiers |
| Filesystem indicators | Selected commonly referenced root-related paths |
| Java runtime | Basic runtime information |
| Instrumentation | Thread inspection is skipped in the current implementation |

Coverage is intentionally limited. Results are clues for investigation, not a definitive root verdict.

## ⚙️ Getting started

### Prerequisites

- Authorized Android device or emulator
- Frida tools installed on your workstation
- Compatible Frida server or Gadget setup
- Node.js and npm
- Permission to instrument the target application

Install Frida tools if needed:

```bash
python -m pip install frida-tools
```

Check Frida:

```bash
frida --version
```

Install project dependencies after cloning:

```bash
npm install
```

### Clone the repository

```bash
git clone https://github.com/uday-g6/android-root-audit.git
cd android-root-audit
npm install
```

## 🚀 Usage

### Audit entry points

- `scripts/emulator_audit.js` — emulator entry point.
- `scripts/physical_device_audit.js` — physical Android device entry point.
- `scripts/android_root_audit.js` — shared read-only audit engine.

Both entry points currently run the same checks. The physical-device entry point has not been validated on a physical device.


Connect your authorized Android test device and confirm that Frida can see it:

```bash
frida-ls-devices
```

Spawn your own test application with the audit script:

```bash
frida -U -f com.example.testapp -l scripts/android_root_audit.js
```

Replace `com.example.testapp` with the package name of an application you own or are explicitly authorized to assess.

For the tested console-only host runner:

```bash
python3 scripts/run_emulator_audit.py --device emulator-5556 --package com.example.testapp
```

Replace the device ID and package name with your authorized test environment.

For an already-running, authorized test process, use:

```bash
frida -U -n ExampleApp -l scripts/android_root_audit.js
```

## 📊 Understanding the results

Each check reports one of four states:

| Status | Interpretation |
|---|---|
| `FOUND` | The specific indicator was observed. Investigate and validate it. |
| `NOT_FOUND` | The check ran, but the indicator was not observed. |
| `UNKNOWN` | The check could not reliably determine a result. |
| `INFO` | Contextual information; not a positive or negative detection. |

**Important:** `NOT_FOUND` does not prove that a device is unrooted. Android package-visibility rules, SELinux, filesystem permissions, vendor customizations, and implementation differences can affect observations. In particular, package lookup failures may be reported as `UNKNOWN` because Android 11+ limits which installed packages an application can query.

### Console-only output

Individual results and numerical totals are displayed in the terminal. No JSON or other report file is written by the runner. The host client uses Frida's `send()` event internally to receive the summary.

## 🧪 Suggested testing workflow

1. Use a dedicated test device or emulator.
2. Record the Android version, build number, device model, and Frida version.
3. Run the audit only against an application within your authorization.
4. Review the terminal output and manually retain only the evidence permitted by your assessment rules.
5. Correlate independent indicators before drawing conclusions.
6. Document environmental limitations and any checks that returned `UNKNOWN`.

## ⚠️ Limitations

This is a **lightweight Java-layer audit**, not a complete forensic or root-detection solution.

- It does not inspect every native library, kernel interface, mount namespace, or SELinux policy.
- It does not validate hardware-backed attestation or Play Integrity verdicts.
- Root implementations and vendor builds may use different indicators.
- Package visibility and access-control restrictions can limit observations.
- Thread inspection is skipped in the current implementation; no conclusion about Frida presence can be drawn from that check.
- A single positive or negative check must not be treated as conclusive evidence.

For check-by-check notes and interpretation guidance, see [`docs/METHODOLOGY.md`](docs/METHODOLOGY.md).

## 🔐 Security & ethical use

This project is intended for **authorized security testing, defensive research, and education**.

- Test only devices and applications you own or have explicit permission to assess.
- Follow the target program's scope and rules of engagement.
- Do not use this project to interfere with third-party services or user data.
- This tool does not provide root concealment, anti-detection, security-control bypass, or Play Integrity bypass functionality.

## 🗺️ Roadmap

Potential future improvements:

- [ ] Add sample sanitized console output
- [ ] Add automated validation tests for report formatting
- [ ] Expand device and Android-version compatibility documentation
- [ ] Document reproducible test environments

Roadmap items are proposals and are not claims of existing functionality.

## 🤝 Contributing

Issues, documentation improvements, and focused pull requests are welcome. Please include:

- Android version and device/emulator details
- Frida version
- Steps to reproduce
- Sanitized output or logs
- Expected and observed behavior

Do not include personal data, authentication tokens, or sensitive application information in public issues.

## 📄 License

No license has been specified yet. Unless and until a license is added to this repository, all rights are reserved and reuse, redistribution, and modification are not granted by default.

---

<div align="center">

**Android Root & Runtime Audit**  
Built for transparent, evidence-led Android security assessment.

<sub>Version 1.2.0 · Frida · JavaScript</sub>

</div>
