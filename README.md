 <div align="center">

# 🛡️ Android Root Audit

### Android Mobile Security Assessment Toolkit

**A Frida-powered Android runtime security assessment toolkit**

[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://github.com/uday-g6/android-root-audit)
[![Platform](https://img.shields.io/badge/platform-Android-green.svg)](https://www.android.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Python](https://img.shields.io/badge/Python-3.x-blue.svg)](https://www.python.org/)
[![Frida](https://img.shields.io/badge/Powered%20by-Frida-red.svg)](https://frida.re/)

**Developed by [Uday G](https://github.com/uday-g6)**

</div>

---

## 📌 Overview

Android Root Audit is a modular Android mobile security assessment toolkit designed to inspect runtime security indicators in Android applications and environments.

The toolkit uses **Python, JavaScript, Node.js, and Frida** to execute modular assessment checks against a selected Android application.

It helps security testers examine root-related indicators, emulator environments, SSL/TLS implementation indicators, instrumentation, debugging, application integrity, platform security, and authentication-related components.

The project is intended for authorized mobile application security testing, security research, and educational use.

## 🎯 Project Objectives

- Organize Android runtime security checks into independent modules.
- Identify root and emulator-related indicators.
- Inspect application security implementation indicators.
- Assess selected runtime and platform security characteristics.
- Provide a reusable command-line assessment workflow.
- Support modular execution and combined assessment workflows.
- Help testers understand potential security weaknesses requiring manual validation.

## ✨ Key Features

| Feature | Description |
|---|---|
| Modular assessment | Run individual security assessment modules. |
| Root assessment | Inspect common root-related indicators. |
| Emulator assessment | Identify emulator-related environment indicators. |
| SSL/TLS assessment | Inspect relevant SSL/TLS implementation indicators. |
| Instrumentation assessment | Inspect runtime instrumentation indicators. |
| Debugger assessment | Inspect debugging-related indicators. |
| Integrity assessment | Examine selected application integrity indicators. |
| Platform assessment | Inspect selected Android platform security characteristics. |
| Application assessment | Examine application-level security indicators. |
| Authentication assessment | Inspect authentication-related implementation indicators. |
| Full assessment | Execute the combined assessment workflow. |
| Frida integration | Perform runtime inspection through Frida. |

## 🔍 Assessment Modules

The toolkit provides the following modules:

| Module | Purpose |
|---|---|
| `full` | Combined mobile security assessment. |
| `root` | Root-related indicator assessment. |
| `emulator` | Emulator environment assessment. |
| `ssl` | SSL/TLS implementation assessment. |
| `instrumentation` | Runtime instrumentation assessment. |
| `debugger` | Debugging-related assessment. |
| `integrity` | Application integrity assessment. |
| `platform` | Android platform security assessment. |
| `application` | Application security assessment. |
| `authentication` | Authentication implementation assessment. |

### 1. Root Assessment

Examines selected indicators commonly associated with rooted Android environments.

### 2. Emulator Assessment

Checks selected characteristics that may indicate an emulator or virtualized Android environment.

### 3. SSL/TLS Assessment

Inspects relevant SSL/TLS classes and implementation indicators that may require further certificate validation and manual testing.

### 4. Instrumentation Assessment

Examines selected runtime indicators associated with instrumentation frameworks and related behavior.

### 5. Debugger Assessment

Checks selected debugging-related indicators in the target application environment.

### 6. Integrity Assessment

Examines selected application integrity indicators. Meaningful signature verification requires trusted reference information.

### 7. Platform Assessment

Inspects selected Android platform security characteristics and framework-related indicators.

### 8. Application Assessment

Performs selected application-level runtime security checks.

### 9. Authentication Assessment

Inspects selected authentication-related classes and implementation indicators.

### 10. Full Assessment

Provides a combined workflow for running the available assessment modules.

## 🧰 Technology Stack

| Technology | Usage |
|---|---|
| Python 3 | Command-line runner and orchestration |
| JavaScript | Runtime assessment logic |
| Node.js | JavaScript execution environment |
| Frida | Android runtime instrumentation |
| Android SDK / ADB | Android device and emulator communication |
| Git | Version control |

## 🏗️ Project Architecture

```text
android-root-audit/
│
├── docs/
│   └── METHODOLOGY.md
│
├── scripts/
│   ├── android_root_audit.js
│   ├── emulator_audit.js
│   ├── physical_device_audit.js
│   ├── full_audit.js
│   ├── run_mobile_audit.py
│   ├── run_emulator_audit.py
│   │
│   ├── application/
│   │   └── application_assessment.js
│   │
│   ├── authentication/
│   │   └── authentication_assessment.js
│   │
│   ├── core/
│   │   └── runtime.js
│   │
│   ├── debugger/
│   │   └── debugger_assessment.js
│   │
│   ├── emulator/
│   │   └── emulator_assessment.js
│   │
│   ├── instrumentation/
│   │   └── instrumentation_assessment.js
│   │
│   ├── integrity/
│   │   └── integrity_assessment.js
│   │
│   ├── platform/
│   │   └── platform_assessment.js
│   │
│   ├── reporting/
│   │   └── console_report.js
│   │
│   ├── root/
│   │   └── root_assessment.js
│   │
│   └── ssl/
│       └── ssl_assessment.js
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Requirements

Before using the toolkit, prepare the following environment:

- Kali Linux, Linux, or another compatible workstation.
- Python 3.
- Node.js and npm.
- Android SDK Platform Tools.
- Android Debug Bridge (ADB).
- Android emulator or an authorized Android test device.
- Frida tools compatible with the target environment.
- Frida server on the test device, where required.
- USB debugging enabled for an authorized physical-device workflow.

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/uday-g6/android-root-audit.git
```

### 2. Enter the Project Directory

```bash
cd android-root-audit
```

### 3. Install Node.js Dependencies

```bash
npm install
```

### 4. Verify Python

```bash
python3 --version
```

### 5. Verify Node.js and npm

```bash
node --version
npm --version
```

### 6. Verify ADB

```bash
adb version
```

### 7. Verify Frida

```bash
frida --version
```

## 📱 Android Environment Setup

### Android Emulator

Start an Android emulator and verify that ADB can detect it.

```bash
adb devices
```

Example device identifier:

```text
emulator-5556
```

### Physical Android Device

For an authorized physical-device assessment:

1. Enable Developer Options.
2. Enable USB debugging.
3. Connect the device to your workstation.
4. Approve the debugging authorization prompt.
5. Verify the device connection.

```bash
adb devices
```

The physical-device and emulator entry points are provided separately. Follow the relevant script requirements and methodology before running an assessment.

## 🔬 Frida Setup

Frida is used for runtime instrumentation and inspection.

Verify the workstation installation:

```bash
frida --version
```

Verify the device connection:

```bash
adb devices
```

Confirm that the Frida environment on the workstation and test device is compatible.

For official installation and setup instructions:

- https://frida.re/docs/installation/
- https://frida.re/docs/android/

## ▶️ Usage

The main Python runner provides a command-line interface for selecting assessment modules.

### Display Help

```bash
python3 scripts/run_mobile_audit.py --help
```

### List Available Modules

```bash
python3 scripts/run_mobile_audit.py --list
```

### Run Full Assessment

```bash
python3 scripts/run_mobile_audit.py \
  --module full \
  --package com.example.auditlab \
  --device emulator-5556
```

### Run Individual Modules

**Root Assessment**

```bash
python3 scripts/run_mobile_audit.py --module root --package com.example.auditlab --device emulator-5556
```

**Emulator Assessment**

```bash
python3 scripts/run_mobile_audit.py --module emulator --package com.example.auditlab --device emulator-5556
```

**SSL/TLS Assessment**

```bash
python3 scripts/run_mobile_audit.py --module ssl --package com.example.auditlab --device emulator-5556
```

**Instrumentation Assessment**

```bash
python3 scripts/run_mobile_audit.py --module instrumentation --package com.example.auditlab --device emulator-5556
```

**Debugger Assessment**

```bash
python3 scripts/run_mobile_audit.py --module debugger --package com.example.auditlab --device emulator-5556
```

**Integrity Assessment**

```bash
python3 scripts/run_mobile_audit.py --module integrity --package com.example.auditlab --device emulator-5556
```

**Platform Assessment**

```bash
python3 scripts/run_mobile_audit.py --module platform --package com.example.auditlab --device emulator-5556
```

**Application Assessment**

```bash
python3 scripts/run_mobile_audit.py --module application --package com.example.auditlab --device emulator-5556
```

**Authentication Assessment**

```bash
python3 scripts/run_mobile_audit.py --module authentication --package com.example.auditlab --device emulator-5556
```

Replace `com.example.auditlab` with the package name of your authorized test application and use the correct device identifier from `adb devices`.

## 🧪 Methodology

The toolkit follows a modular runtime assessment approach:

1. **Environment preparation** — configure the Android emulator or authorized test device.
2. **Device identification** — identify the connected Android target.
3. **Application selection** — specify the target application package.
4. **Runtime initialization** — initialize the required Frida environment.
5. **Module execution** — execute the selected assessment checks.
6. **Indicator collection** — collect observations from the implemented checks.
7. **Result presentation** — display assessment output through the reporting component.
8. **Manual validation** — investigate findings and verify their security impact.

For additional methodology details, see [`docs/METHODOLOGY.md`](docs/METHODOLOGY.md).

## 📊 Results and Reporting

The reporting component is located at:

```text
scripts/reporting/console_report.js
```

Assessment results should be interpreted as security indicators rather than automatic proof of exploitable vulnerabilities.

A tester should manually validate each relevant observation and document:

- The affected application or component.
- The observed security indicator.
- The test environment.
- The potential security impact.
- Evidence supporting the finding.
- Recommended remediation.

## ⚠️ Important Limitations

- The toolkit only evaluates checks implemented in its available assessment modules.
- A detected indicator does not automatically confirm an exploitable vulnerability.
- Root-related checks may produce false positives or false negatives.
- Emulator detection is heuristic and may vary between Android environments.
- Detecting SSL/TLS classes does not prove that certificate pinning is enabled or enforced.
- Instrumentation indicators do not independently establish application compromise.
- Integrity checks require trusted reference information for meaningful signature verification.
- Framework class availability does not replace AndroidManifest.xml analysis.
- Biometric and Android Keystore class availability does not prove secure authentication or key handling.
- Play Integrity and hardware-backed attestation require separate authorized validation.
- Emulator results may differ from physical-device results.
- Runtime compatibility depends on Android version, application behavior, device configuration, and Frida compatibility.
- Successful syntax checks do not guarantee runtime compatibility with every Android version or application.

## 🔐 Security and Responsible Use

This project is intended for:

- Authorized Android application security assessments.
- Security testing in controlled environments.
- Mobile application security research.
- Educational and learning purposes.
- Testing applications and devices owned by you or for which you have permission.

**Do not use this toolkit against applications, devices, or systems without authorization.**

The user is responsible for obtaining appropriate permission and complying with applicable laws and policies.

## 🔏 Privacy and Data Handling

Treat assessment output as potentially sensitive security information.

- Review collected output before sharing it.
- Do not publish private application information.
- Do not commit credentials, tokens, or personal data.
- Remove sensitive device identifiers from public evidence.
- Store assessment evidence securely.
- Review the source code and execution environment before using the toolkit in sensitive environments.

## 🛠️ Troubleshooting

| Problem | Suggested Check |
|---|---|
| Device not detected | Run `adb devices`. |
| Frida connection failure | Check Frida workstation and device compatibility. |
| Target application not running | Open the application on the selected device. |
| Package not found | Verify the application package name. |
| Module execution failure | Check the terminal output and required environment. |
| Node.js dependency error | Run `npm install` from the project directory. |
| Python command failure | Verify Python 3 installation and script arguments. |

## 📚 Documentation

Additional project documentation:

- [Assessment Methodology](docs/METHODOLOGY.md)
- [Project Source Code](scripts/)
- [Repository](https://github.com/uday-g6/android-root-audit)

## 🤝 Contributions

Contributions, bug reports, suggestions, and improvements are welcome.

When contributing:

1. Keep assessment modules modular.
2. Follow the existing project structure.
3. Validate JavaScript syntax.
4. Validate Python syntax.
5. Document new assessment behavior.
6. Avoid committing sensitive information.

## 👨‍💻 Author

**Uday G**

Cybersecurity enthusiast focused on mobile application security, vulnerability assessment, and security research.

- GitHub: [@uday-g6](https://github.com/uday-g6)
- Project: [Android Root Audit](https://github.com/uday-g6/android-root-audit)

---

<div align="center">

**🛡️ Android Root Audit — Android Runtime Security Assessment**

*Built for authorized mobile security testing and research.*

</div>