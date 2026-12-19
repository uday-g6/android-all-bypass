import { Java, runJava, report } from '../core/runtime.js';

runJava('integrity', () => {
    try {
        const context = Java.use('android.app.ActivityThread')
            .currentApplication();

        if (context === null) {
            report('integrity', 'Application context', 'UNKNOWN');
            return;
        }

        const packageName = String(context.getPackageName());
        const pm = context.getPackageManager();
        const info = pm.getPackageInfo(packageName, 0);

        report('integrity', 'Installed package identity', 'INFO', {
            packageName,
            versionName: String(info.versionName.value)
        });

        report('integrity', 'Signing information', 'INFO', {
            note: 'Use an authorized APK comparison to validate signing identity.'
        });
    } catch (error) {
        report('integrity', 'Package metadata', 'ERROR', {
            message: String(error)
        });
    }
});
