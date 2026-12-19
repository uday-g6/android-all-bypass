# Assessment Methodology

## 1. Purpose

Android Mobile Security Toolkit v2.0.0 performs modular runtime security assessments of authorized Android test applications.

It collects security indicators through Frida and displays results in the local terminal.

## 2. Assessment Areas

### Root indicators
Checks selected filesystem paths and package indicators associated with rooted Android environments.

### Emulator indicators
Reviews selected Android Build properties for common emulator characteristics.

### SSL/TLS indicators
Checks for relevant Java SSL, TrustManager, HostnameVerifier, Conscrypt, and OkHttp classes.

Class availability alone does not demonstrate whether certificate pinning is active.

### Instrumentation indicators
Reviews loaded module names for selected instrumentation-related strings.

An indicator is not proof of unauthorized instrumentation.

### Debugger indicators
Checks Android debugger state and the TracerPid value exposed through process status.

### Application integrity
Collects application identity and version information. Trusted APK comparison and signature validation require a separate reference-validation process.

### Platform
Collects selected Android version, SDK, build, and SELinux information.

### Application framework
Checks selected framework classes. Exported components, permissions, intent filters, and provider exposure require manifest analysis.

### Authentication
Checks availability of selected biometric and Android Keystore APIs. API availability does not establish correct implementation or secure key usage.

## 3. Execution

The Python runner:

1. Selects an Android emulator.
2. Locates the requested running application process.
3. Compiles the selected Frida JavaScript entry point.
4. Attaches to the application process.
5. Loads the assessment script.
6. Displays Frida messages in the terminal.
7. Unloads the script and detaches when stopped.

## 4. Data Handling

Assessment messages are sent to the local Frida host process and displayed in the terminal.

The toolkit does not intentionally persist assessment findings to report files or upload them to external services.

Users must avoid sharing logs or terminal output containing sensitive application or device information.

## 5. Validation Boundaries

Results are indicators, not definitive vulnerability findings.

Runtime behavior depends on Android version, application implementation, process state, and Frida compatibility.

Static APK analysis, manifest review, network testing, cryptographic validation, and backend authorization testing may be required to reach a security conclusion.

## 6. Authorization

Run assessments only against applications and devices that you own or are explicitly authorized to test.

Do not use this toolkit to defeat protections in third-party applications without authorization.
