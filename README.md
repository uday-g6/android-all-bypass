# Android All Bypass
### Frida-Based Android Security Assessment Toolkit

[![Platform](https://img.shields.io/badge/Platform-Android-green)](https://developer.android.com/)
[![Language](https://img.shields.io/badge/Language-JavaScript-yellow)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Instrumentation](https://img.shields.io/badge/Instrumentation-Frida-blue)](https://frida.re/)
[![Status](https://img.shields.io/badge/Release-Alpha-orange)](STATUS.md)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

An extensible collection of Frida-based scripts for observing Android runtime security indicators and supporting authorized mobile application security assessments.

The project currently includes 14 standalone assessment modules and an additional comprehensive root assessment script.

> **Project status:** Initial runtime discovery completed across all 14 modules on a dedicated Android emulator. Detection accuracy and application-level security behavior remain under validation.

## Table of Contents

- [Overview](#overview)
- [Assessment Modules](#assessment-modules)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Validation](#validation)
- [Testing Environment](#testing-environment)
- [Limitations](#limitations)
- [Responsible Use](#responsible-use)

## Overview

The toolkit supports runtime observation and security review across several Android application security areas:

- Root and emulator indicators
- TLS and certificate-pinning components
- Debugger and instrumentation indicators
- Biometric and authentication APIs
- Authorization and access-control review
- API and application integrity components
- Android component security
- Network and local data security
- Native library and export discovery

The scripts are independent modules. They can be executed individually against an authorized Android application using Frida.

The repository name is retained for project continuity. The toolkit should be understood as an assessment and observation project, not a universal security bypass solution.

## Assessment Modules

| No. | Module | Assessment Focus |
|---|---|---|
| 01 | Root Assessment | Root-related files, properties and build indicators |
| 02 | Emulator Assessment | Emulator-related device and build indicators |
| 03 | SSL Pinning Assessment | TLS and certificate-pinning class discovery |
| 04 | Debugger Assessment | Runtime debugger state |
| 05 | Anti-Frida Assessment | Frida-related runtime indicators |
| 06 | Biometric Assessment | Android biometric API discovery |
| 07 | Authentication Assessment | Authentication-related class discovery |
| 08 | Authorization Assessment | Access-control review support |
| 09 | API Security Assessment | Networking framework discovery |
| 10 | App Integrity Assessment | Integrity and attestation API discovery |
| 11 | Android Components | Activities, services, receivers and providers |
| 12 | Network Security | TLS and certificate validation API discovery |
| 13 | Local Data Assessment | Storage and cryptographic API discovery |
| 14 | Native Security | Native libraries and exported symbol discovery |

### Additional Assessment Script

`root-assessment/root_assessment_comprehensive.js`

Provides an additional comprehensive root-indicator assessment.

## Project Structure

```text
android-all-bypass/
├── 01_root_bypass.js
├── 01_root_bypass_v2.js
├── 02_emulator_bypass.js
├── 03_ssl_pinning_bypass.js
├── 04_debugger_bypass.js
├── 05_anti_frida_bypass.js
├── 06_biometric_bypass.js
├── 07_authentication_bypass.js
├── 08_authorization_bypass.js
├── 09_api_security_bypass.js
├── 10_app_integrity_bypass.js
├── 11_android_components_bypass.js
├── 12_network_security_bypass.js
├── 13_local_data_bypass.js
├── 14_native_security_checks.js
├── root-assessment/
│   └── root_assessment_comprehensive.js
├── docs/
│   └── METHODOLOGY.md
├── README.md
├── STATUS.md
├── CHANGELOG.md
├── package.json
├── package-lock.json
└── .gitignore
```

Local test backups and temporary output files are excluded from version control.

## Requirements

- Kali Linux or another supported Linux distribution
- Node.js and npm
- Android SDK Platform Tools (ADB)
- Android emulator or authorized test device
- Frida and Frida command-line tools
- An application package approved for security testing

Frida client and server versions should be compatible.

## Installation

Clone the repository:

```bash
git clone https://github.com/uday-g6/android-all-bypass.git
cd android-all-bypass
```

Install dependencies:

```bash
npm install
```

Confirm Frida availability:

```bash
frida --version
adb devices
```

## Usage

Identify the authorized test device:

```bash
adb devices
```

Example using a specific emulator:

```bash
frida -D emulator-5556 -f com.example.testapp -l 01_root_bypass.js
```

Replace `com.example.testapp` with the package name of your authorized test application.

Run another assessment module by changing the script filename:

```bash
frida -D emulator-5556 -f com.example.testapp -l 03_ssl_pinning_bypass.js
```

Run the comprehensive root assessment:

```bash
frida -D emulator-5556 -f com.example.testapp -l root-assessment/root_assessment_comprehensive.js
```

For a USB-connected device, use the appropriate Frida device option, such as `-U`, after confirming the device connection.

## Validation

Check JavaScript syntax:

```bash
npm run check
```

Individual script syntax can also be checked with:

```bash
node --check 01_root_bypass.js
```

Successful syntax checks and script execution demonstrate basic technical operation. They do not establish detection accuracy or prove that an application is vulnerable.

See [STATUS.md](STATUS.md) for the current validation state and [docs/METHODOLOGY.md](docs/METHODOLOGY.md) for the assessment process.

## Testing Environment

Initial runtime observations were collected using:

| Component | Recorded Environment |
|---|---|
| Host | Kali Linux |
| Target | Dedicated Android emulator |
| ADB serial | `emulator-5556` |
| Android API | 37 |
| Architecture | x86_64 |
| Build type | userdebug |
| Instrumentation | Frida 17.26.2 |
| Test application | `com.example.fridatest` |

The test application was a basic Frida test application. It does not implement every security feature assessed by the toolkit.

These results must not be interpreted as validation against a production banking or commercial application.

## Limitations

- Detection logic may produce false positives and false negatives.
- Framework class discovery does not prove application-level implementation.
- API availability does not prove secure or insecure configuration.
- Absence of an observed indicator does not prove that a security control is absent.
- Application-specific behavior requires dedicated test cases.
- Android and Frida compatibility requires broader testing.
- Automated vulnerability verification and reporting are not yet implemented.

## Responsible Use

This project is intended for:

- Authorized Android application security assessments
- Mobile application VAPT
- Security research in controlled environments
- Educational and laboratory testing

Only test applications and devices for which you have explicit authorization.

Do not access unauthorized accounts, data, services or systems. Do not perform destructive testing or modify production security controls without approval.

## License

This project is intended to be distributed under the MIT License. See the repository license file when available.
