<div align="center">

# Android Root & Runtime Audit

### A lightweight, read-only Android runtime assessment toolkit powered by Frida.

<p>
  <img src="https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android">
  <img src="https://img.shields.io/badge/Runtime-Frida-4B8BBE?style=for-the-badge" alt="Frida">
  <img src="https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Version-1.1.0-64748b?style=for-the-badge" alt="Version 1.1.0">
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

The script is designed to provide a readable console report and a structured JSON summary that can be captured by a Frida host client. It is intended for security researchers, mobile application testers, and Android developers who need a lightweight starting point for device-state investigation.

> **Read-only by design:** this project observes selected indicators. It does not modify device state, root a device, conceal instrumentation, or bypass application protections.

## ✨ Assessment coverage

| Area | What is inspected |
|---|---|
| Build metadata | Fingerprint, build tags, build type, manufacturer, model, device and brand |
| System properties | Selected debug, secure-build, verified-boot and bootloader-state properties |
| Root-manager visibility | Visibility checks for a small set of known root-management package identifiers |
| Filesystem indicators | Selected commonly referenced root-related paths |
| Java runtime | Basic runtime information |
| Instrumentation clues | A limited set of Frida-related thread-name indicators |

Coverage is intentionally limited. Results are clues for investigation, not a definitive root verdict.

## 🧭 How it works

```text
┌────────────────────────────┐
│     Authorized Android     │
│       test application     │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│       Frida runtime        │
│  android_root_audit.js     │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│   Read-only Java checks    │
│  Build · Properties · PM   │
│  Filesystem · Runtime      │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│      Result processing     │
│ FOUND · NOT_FOUND · UNKNOWN│
└─────────────┬──────────────┘
              │
        ┌─────┴─────┐
        ▼           ▼
┌────────────┐ ┌────────────┐
│   Console  │ │ JSON /     │
│   report   │ │ Frida send │
└────────────┘ └────────────┘
```

## 📁 Project structure

```text
android-root-audit/
├── docs/
│   └── METHODOLOGY.md
├── scripts/
│   └── android_root_audit.js
└── README.md
```

## ⚙️ Getting started

### Prerequisites

- Android device or emulator used for authorized testing
- Frida installed on your workstation
- A compatible Frida server or Frida Gadget setup on the test environment
- Permission to instrument the target application

Install Frida tooling on your workstation if it is not already installed:

```bash
python -m pip install frida-tools
```

Check the installation:

```bash
frida --version
```

### Clone the repository

```bash
git clone https://github.com/uday-g6/android-root-audit.git
cd android-root-audit
```

## 🚀 Usage

Connect your authorized Android test device and confirm that Frida can see it:

```bash
frida-ls-devices
```

Spawn your own test application with the audit script:

```bash
frida -U -f com.example.testapp -l scripts/android_root_audit.js
```

Replace `com.example.testapp` with the package name of an application you own or are explicitly authorized to assess.

For an already-running, authorized test process, use:

```bash
frida -U -n ExampleApp -l scripts/android_root_audit.js
```

## 📊 Understanding the results

Each check reports one of three states:

| Status | Interpretation |
|---|---|
| `FOUND` | The specific indicator was observed. Investigate and validate it. |
| `NOT_FOUND` | The check ran, but the indicator was not observed. |
| `UNKNOWN` | The check could not reliably determine a result. |

**Important:** `NOT_FOUND` does not prove that a device is unrooted. Android package-visibility rules, SELinux, filesystem permissions, vendor customizations, and implementation differences can affect observations. In particular, package lookup failures may be reported as `UNKNOWN` because Android 11+ limits which installed packages an application can query.

### JSON reporting

The script prints a JSON summary and sends a Frida message using `send()`:

```javascript
{
  type: "android-root-audit",
  report: {
    // Audit metadata, summary counts, and individual results
  }
}
```

A host-side Frida client can consume this event through its message callback.

## 🧪 Suggested testing workflow

1. Use a dedicated test device or emulator.
2. Record the Android version, build number, device model, and Frida version.
3. Run the audit only against an application within your authorization.
4. Save the console output and JSON report with the test evidence.
5. Correlate independent indicators before drawing conclusions.
6. Document environmental limitations and any checks that returned `UNKNOWN`.

## ⚠️ Limitations

This is a **lightweight Java-layer audit**, not a complete forensic or root-detection solution.

- It does not inspect every native library, kernel interface, mount namespace, or SELinux policy.
- It does not validate hardware-backed attestation or Play Integrity verdicts.
- Root implementations and vendor builds may use different indicators.
- Package visibility and access-control restrictions can limit observations.
- Frida thread names are weak indicators; their absence does not establish that Frida is absent.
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

- [ ] Add sample sanitized console and JSON output
- [ ] Add automated validation tests for report formatting
- [ ] Expand device and Android-version compatibility documentation
- [ ] Add a host-side report export example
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

<sub>Version 1.1.0 · Frida · JavaScript</sub>

</div>
