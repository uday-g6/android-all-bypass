# Android Mobile Security Toolkit

**Version:** 2.0.0
**Platform:** Android
**Category:** Mobile Application Security Assessment
**Technology:** Frida, Python and JavaScript

A modular Android mobile security assessment toolkit for authorized application testing and controlled security research.

## Key Features

- Root indicator assessment
- Android emulator assessment
- SSL/TLS security indicators
- Runtime instrumentation indicators
- Debugger and tracing assessment
- Application integrity information
- Android platform and SELinux assessment
- Application framework checks
- Biometric and Android Keystore availability
- Individual and complete security assessments
- Terminal-based results

## Requirements

- Kali Linux or another supported Linux distribution
- Python 3
- Node.js and npm
- Android SDK Platform Tools (ADB)
- Android emulator
- Frida tools
- Compatible Frida Server
- Authorized Android test application

## Installation

Clone the repository:

    git clone https://github.com/uday-g6/android-root-audit.git
    cd android-root-audit
    git switch feature/mobile-security-assessment

Install dependencies:

    npm install
    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install --upgrade pip
    python -m pip install frida-tools

Verify installation:

    python3 --version
    node --version
    npm --version
    adb version
    frida --version

## Frida and Android Setup

Configure the Android SDK:

    export ANDROID_HOME="$HOME/Android/Sdk"
    export ANDROID_SDK_ROOT="$ANDROID_HOME"
    export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"

Check the emulator:

    adb devices

Identify its architecture:

    adb -s emulator-5554 shell getprop ro.product.cpu.abi

Download the matching Frida Server from the official project:

https://github.com/frida/frida

Transfer the server to your authorized emulator:

    adb -s emulator-5554 push ./frida-server /data/local/tmp/frida-server

Start it where emulator root access is available:

    adb -s emulator-5554 shell

    su
    chmod 755 /data/local/tmp/frida-server
    /data/local/tmp/frida-server &

Verify connectivity:

    frida-ps -D emulator-5554

Use compatible Frida host and server versions.

## Prepare the Test Application

Launch your authorized test application:

    adb -s emulator-5554 shell monkey -p com.example.auditlab 1

Verify its process:

    adb -s emulator-5554 shell pidof com.example.auditlab

Replace the example package name and emulator serial with your own test environment values.

## Available Assessments

| Module | Assessment |
|---|---|
| `root` | Root indicators |
| `emulator` | Emulator indicators |
| `ssl` | SSL/TLS security indicators |
| `instrumentation` | Runtime instrumentation indicators |
| `debugger` | Debugger and tracing indicators |
| `integrity` | Application integrity information |
| `platform` | Android platform and SELinux |
| `application` | Application framework checks |
| `authentication` | Biometric and Keystore availability |
| `full` | All assessment modules |

## Run the Toolkit

List available modules:

    python3 scripts/run_mobile_audit.py --list

Display command options:

    python3 scripts/run_mobile_audit.py --help

### Individual Assessment Commands

Replace `com.example.auditlab` with your authorized application's package name and `emulator-5554` with your emulator serial.

Root assessment:

    python3 scripts/run_mobile_audit.py --module root --package com.example.auditlab --device emulator-5554

Emulator assessment:

    python3 scripts/run_mobile_audit.py --module emulator --package com.example.auditlab --device emulator-5554

SSL/TLS assessment:

    python3 scripts/run_mobile_audit.py --module ssl --package com.example.auditlab --device emulator-5554

Instrumentation assessment:

    python3 scripts/run_mobile_audit.py --module instrumentation --package com.example.auditlab --device emulator-5554

Debugger assessment:

    python3 scripts/run_mobile_audit.py --module debugger --package com.example.auditlab --device emulator-5554

Integrity assessment:

    python3 scripts/run_mobile_audit.py --module integrity --package com.example.auditlab --device emulator-5554

Platform assessment:

    python3 scripts/run_mobile_audit.py --module platform --package com.example.auditlab --device emulator-5554

Application assessment:

    python3 scripts/run_mobile_audit.py --module application --package com.example.auditlab --device emulator-5554

Authentication assessment:

    python3 scripts/run_mobile_audit.py --module authentication --package com.example.auditlab --device emulator-5554

### Complete Assessment

Run all available modules:

    python3 scripts/run_mobile_audit.py --module full --package com.example.auditlab --device emulator-5554

Press `Ctrl+C` to stop an assessment.

## Project Structure

```text
android-root-audit/
├── docs/
│   └── METHODOLOGY.md
├── scripts/
│   ├── core/runtime.js
│   ├── root/root_assessment.js
│   ├── emulator/emulator_assessment.js
│   ├── ssl/ssl_assessment.js
│   ├── instrumentation/instrumentation_assessment.js
│   ├── debugger/debugger_assessment.js
│   ├── integrity/integrity_assessment.js
│   ├── platform/platform_assessment.js
│   ├── application/application_assessment.js
│   ├── authentication/authentication_assessment.js
│   ├── reporting/console_report.js
│   ├── android_root_audit.js
│   ├── emulator_audit.js
│   ├── physical_device_audit.js
│   ├── full_audit.js
│   ├── run_emulator_audit.py
│   └── run_mobile_audit.py
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Authorization and Responsible Testing

Use this toolkit only on Android applications and devices that you own or have explicit permission to assess. Obtain authorization before performing security testing. Do not use the toolkit to access, modify, or extract data without permission.

## Assessment Limitations

- Results are based on checks implemented in the available assessment modules.
- A detected indicator does not automatically confirm an exploitable vulnerability.
- Some checks depend on Android version, device configuration, application state, and Frida compatibility.
- Emulator results may differ from results on physical devices.
- Review findings manually and validate them before reporting security issues.
- This toolkit does not guarantee complete vulnerability coverage or certify an application as secure.

## Output and Privacy

- Assessment findings are displayed in the terminal through Frida messaging.
- The toolkit does not intentionally create assessment report files or automatically upload results to a cloud service.
- Keep test artifacts outside the repository unless they are sanitized and intended for publication.
- Never commit credentials, personal information, device identifiers, private application data, or sensitive logs.

### Interpreting Assessment Results

- Root indicators can produce false positives and false negatives.
- Emulator detection is heuristic and may vary across Android environments.
- Detecting SSL/TLS classes does not prove that certificate pinning is enabled or enforced.
- Instrumentation indicators do not establish that an application is compromised.
- Integrity checks require trusted reference data for meaningful signature verification.
- Framework class availability does not replace AndroidManifest.xml analysis.
- Biometric and Android Keystore class availability does not prove secure authentication or key handling.
- Play Integrity and hardware-backed attestation require separate authorized validation.
- Successful syntax checks do not prove runtime compatibility with every Android version or application.
