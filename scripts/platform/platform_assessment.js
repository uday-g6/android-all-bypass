import { Java, runJava, report } from '../core/runtime.js';

runJava('platform', () => {
    try {
        const Build = Java.use('android.os.Build');
        const Version = Java.use('android.os.Build$VERSION');

        report('platform', 'Android platform', 'INFO', {
            release: String(Version.RELEASE.value),
            sdk: Number(Version.SDK_INT.value),
            fingerprint: String(Build.FINGERPRINT.value)
        });
    } catch (_) {
        report('platform', 'Build metadata', 'UNKNOWN');
    }

    try {
        const SELinux = Java.use('android.os.SELinux');
        report('platform', 'SELinux enforcement', 'INFO', {
            enabled: Boolean(SELinux.isSELinuxEnabled()),
            enforced: Boolean(SELinux.isSELinuxEnforced())
        });
    } catch (_) {
        report('platform', 'SELinux state', 'UNKNOWN');
    }
});
