# Android Application Security Assessment Methodology

## 1. Purpose

This document describes the methodology for using the Android All Bypass toolkit during authorized Android application security assessments.

The toolkit provides Frida-based runtime observation and discovery scripts. Findings require manual review and application-specific validation.

## 2. Scope and Authorization

Before testing:

1. Obtain explicit authorization from the application or system owner.
2. Define the application, versions, devices and environments in scope.
3. Confirm permitted testing techniques.
4. Identify prohibited actions and data-handling requirements.
5. Use dedicated test accounts and non-production data where possible.

Testing must remain within the approved scope.

## 3. Assessment Workflow

### Step 1 — Environment Preparation

Record:

- Host operating system
- Android version and API level
- Device or emulator model
- Architecture and build type
- ADB connection details
- Frida client and server versions
- Application package and version

Confirm that the target is the authorized test device.

### Step 2 — Application Reconnaissance

Identify the application package, version and relevant components.

Where permitted, perform static APK analysis to understand:

- Manifest declarations
- Application components
- Permissions
- Network security configuration
- Relevant libraries and dependencies
- Security-sensitive code paths

### Step 3 — Runtime Assessment

Select the relevant module and execute it against the authorized application using Frida.

Record the exact module, command, environment and output.

Runtime observations should be treated as indicators rather than confirmed vulnerabilities.

### Step 4 — Manual Validation

Validate each potentially relevant observation using application-specific test cases.

Examples include:

- Root and emulator checks
- Certificate validation and hostname verification
- Debugger and instrumentation handling
- Biometric authentication enforcement
- Authentication and session management
- Authorization and object ownership
- API access controls
- Application integrity verification
- Exported component access
- Network configuration
- Local data protection
- Native security implementation

Do not infer a vulnerability solely from the presence or absence of a class, method, library or exported symbol.

### Step 5 — Evidence Collection

For each confirmed finding, record:

| Field | Description |
|---|---|
| Finding ID | Unique reference |
| Title | Concise vulnerability name |
| Application | Package and version |
| Component | Affected feature or endpoint |
| Environment | Device, OS and test configuration |
| Preconditions | Required test conditions |
| Reproduction | Repeatable test procedure |
| Evidence | Relevant sanitized output or screenshots |
| Impact | Demonstrable security consequence |
| Severity | Justified risk rating |
| Recommendation | Actionable remediation |
| Retest | Verification after remediation |

Do not collect or publish unnecessary passwords, tokens, personal information or production secrets.

### Step 6 — Reporting and Retesting

Separate confirmed vulnerabilities from informational observations and unverified indicators.

Provide reproducible evidence and practical remediation guidance. Retest reported issues after remediation.

## 4. Module Coverage

| Assessment Area | Review Focus |
|---|---|
| Root | Root-related filesystem and build indicators |
| Emulator | Emulator-related device properties |
| SSL pinning | Certificate-pinning and trust components |
| Debugger | Debugger state |
| Anti-Frida | Instrumentation-related indicators |
| Biometrics | Biometric APIs and enforcement |
| Authentication | Credentials, sessions and authentication behavior |
| Authorization | Roles, permissions, ownership and IDOR/BOLA |
| API security | API authentication, authorization and input handling |
| App integrity | Integrity and attestation mechanisms |
| Android components | Activities, services, receivers and providers |
| Network security | TLS, certificates and cleartext policy |
| Local data | Preferences, databases, files and encryption |
| Native security | Native libraries and exported symbols |

## 5. Result Classification

Use the following distinctions when documenting results:

- **Observed:** An indicator or runtime behavior was detected.
- **Not observed:** The current test did not detect the indicator.
- **Unknown:** The test could not establish a reliable result.
- **Partially validated:** Some expected behavior was verified, but coverage remains incomplete.
- **Confirmed finding:** A security weakness was reproduced and its impact validated.

A successful script execution is not equivalent to a confirmed security finding.

## 6. Methodology Limitations

- Runtime class discovery does not prove that an application uses a discovered API.
- Framework classes may be present even when the application does not use the corresponding feature.
- A missing class does not prove the absence of a security control.
- Runtime visibility depends on application context, Android version and implementation.
- Candidate matching may produce false positives or false negatives.
- Results require manual verification and appropriate test coverage.

## 7. Responsible Testing

Perform testing only on systems for which authorization has been granted.

Avoid destructive actions, unauthorized access, production data modification and unnecessary collection of sensitive information.

Preserve test evidence securely and disclose confirmed vulnerabilities through the agreed reporting process.
