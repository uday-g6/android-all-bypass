# Android Mobile Security Toolkit

**Version:** 2.0.0

A modular Frida-based Android security assessment toolkit for authorized application testing in controlled environments.

## Features

- Root indicator assessment
- Android emulator indicator assessment
- SSL/TLS implementation and certificate-pinning indicators
- Frida and instrumentation indicator assessment
- Debugger and tracing indicator assessment
- Application integrity information
- Android platform and SELinux assessment
- Application component framework checks
- Biometric and Android Keystore availability checks
- Individual module execution or combined assessment

## Project Structure

```text
android-root-audit/
├── docs/
│   └── METHODOLOGY.md
├── scripts/
│   ├── core/
│   │   └── runtime.js
│   ├── root/
│   │   └── root_assessment.js
│   ├── emulator/
│   │   └── emulator_assessment.js
│   ├── ssl/
│   │   └── ssl_assessment.js
│   ├── instrumentation/
│   │   └── instrumentation_assessment.js
│   ├── debugger/
│   │   └── debugger_assessment.js
│   ├── integrity/
│   │   └── integrity_assessment.js
│   ├── platform/
│   │   └── platform_assessment.js
│   ├── application/
│   │   └── application_assessment.js
│   ├── authentication/
│   │   └── authentication_assessment.js
│   ├── reporting/
│   │   └── console_report.js
│   ├── full_audit.js
│   └── run_mobile_audit.py
├── package.json
└── package-lock.json
```

Legacy v1.x scripts are retained for compatibility and historical continuity.

## Requirements

- Linux testing workstation
- Python 3
- Node.js and npm
- Android SDK Platform Tools (`adb`)
- Android emulator
- Frida tools compatible with the target Frida server
- A test application you own or are authorized to assess

## Installation

Clone the repository:

```bash
git clone https://github.com/uday-g6/android-root-audit.git
cd android-root-audit
```

Install JavaScript dependencies:

```bash
npm install
```

Install Frida tools in your Python environment using the official Frida distribution instructions.

Verify the installation:

```bash
frida --version
adb devices
```

## Available Modules

List modules:

```bash
python scripts/run_mobile_audit.py --list
```

| Module | Assessment |
|---|---|
| full | Combined assessment |
| root | Root indicators |
| emulator | Emulator indicators |
| ssl | SSL/TLS implementation indicators |
| instrumentation | Instrumentation indicators |
| debugger | Debugger and tracing indicators |
| integrity | Application integrity information |
| platform | Android platform and SELinux |
| application | Application framework checks |
| authentication | Biometric and Keystore availability |

## Usage

Start an Android emulator and launch your authorized test application.

Confirm its package name and that it is running.

Run the combined assessment:

```bash
python scripts/run_mobile_audit.py \
  --package com.example.testapp \
  --module full
```

Run an individual module:

```bash
python scripts/run_mobile_audit.py \
  --package com.example.testapp \
  --module root
```

Select a particular emulator:

```bash
python scripts/run_mobile_audit.py \
  --device emulator-5554 \
  --package com.example.testapp \
  --module ssl
```

Press Ctrl+C to stop the assessment.

The runner selects Android emulator devices only. It does not automatically attach to physical USB devices.

## Output and Privacy

- Findings are displayed in the terminal through Frida messaging.
- The toolkit does not intentionally create assessment report files.
- No automatic report upload or cloud submission is implemented.
- Do not commit application data, device identifiers, credentials, screenshots, logs, or personal information.
- Keep local test artifacts outside the repository.

## Assessment Limitations

This project provides security indicators and initial runtime checks. It is not a complete Android security certification.

Examples:

- Root indicators can produce false positives and false negatives.
- Emulator indicators are heuristic.
- Detecting SSL classes does not prove certificate pinning is enabled or enforced.
- Instrumentation indicators do not establish that an application is compromised.
- Integrity checks require trusted reference data for meaningful signature verification.
- Framework class availability does not replace AndroidManifest.xml analysis.
- Biometric and Keystore class availability does not prove secure authentication or key handling.
- Play Integrity and hardware-backed attestation require separate authorized validation.

A successful compilation does not prove that runtime checks work on every Android version or application.

## Authorization

Use only on applications and devices you own or have explicit permission to assess.

This project is designed for security assessment and controlled validation. It does not provide universal protection-bypass functionality for third-party applications.

## License

See the repository license, if present.
