# Methodology and Check Reference

## 1. Build metadata

The script reads public `android.os.Build` fields. `test-keys`, `userdebug`, or `eng` values can be useful clues, but custom builds may use different values and legitimate engineering builds may also contain them.

## 2. System properties

The script reads selected properties:

| Property | Example signal | Caution |
|---|---|---|
| `ro.debuggable` | `1` | Build configuration clue |
| `ro.secure` | `0` | Build configuration clue |
| `ro.build.type` | `eng` or `userdebug` | Not proof of root |
| `ro.build.tags` | `test-keys` | Not proof of root |
| `ro.boot.verifiedbootstate` | `orange` | Boot verification state clue |
| `ro.boot.flash.locked` | `0` | Bootloader state clue |
| `ro.boot.vbmeta.device_state` | `unlocked` | Bootloader state clue |

Access and values vary by Android version and vendor.

## 3. Package visibility

Android 11 and later restrict which installed packages an application can query. A failed package lookup can mean either that the package is absent or that it is not visible. The script marks these cases `UNKNOWN`.

## 4. Filesystem checks

The script checks a short list of commonly referenced paths. Access may be restricted, paths vary across devices, and root implementations can use different locations. A missing path is not proof that root is absent.

## 5. Runtime and instrumentation

Java runtime properties are informational. Thread inspection is skipped in the current implementation for runtime compatibility. This audit makes no conclusion about Frida presence from thread names.

## 6. Interpreting findings

Correlate independent evidence. Do not classify a device as rooted or unrooted from one property, package lookup, or file path. Record the Android build and test conditions alongside your assessment notes, following your evidence-retention policy.
