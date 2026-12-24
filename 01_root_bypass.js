'use strict';

/*
 * Module 01 v2: Android Root Assessment
 * Purpose: Read-only root indicator assessment.
 * Runtime: Frida on an authorized Android test device.
 *
 * Important:
 * Inaccessible paths are UNKNOWN, not NOT DETECTED.
 * Build properties are indicators, not proof of root.
 */

console.log('\n================================');
console.log(' MODULE 01 v2 - ROOT ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const File = Java.use('java.io.File');
        const Build = Java.use('android.os.Build');
        const SystemProperties = Java.use('android.os.SystemProperties');

        let detected = 0;
        let clear = 0;
        let unknown = 0;
        let errors = 0;

        function report(label, status, detail) {
            console.log('[' + status + '] ' + label +
                (detail ? ' - ' + detail : ''));

            if (status === 'DETECTED') detected++;
            else if (status === 'NOT DETECTED') clear++;
            else if (status === 'UNKNOWN') unknown++;
            else errors++;
        }

        // 1. Filesystem indicators
        console.log('[1] FILESYSTEM CHECKS');

        const paths = [
            '/system/bin/su',
            '/system/xbin/su',
            '/sbin/su',
            '/system/app/Superuser.apk',
            '/system/priv-app/Superuser.apk',
            '/data/adb/magisk',
            '/sbin/.magisk',
            '/data/adb/ksu',
            '/data/adb/ap'
        ];

        paths.forEach(function (path) {
            try {
                const file = File.$new(path);
                const exists = file.exists();

                if (exists) {
                    report(path, 'DETECTED', 'Path exists');
                } else {
                    const parent = file.getParentFile();

                    if (parent && parent.exists() && !parent.canRead()) {
                        report(path, 'UNKNOWN', 'Parent directory inaccessible');
                    } else {
                        report(path, 'UNKNOWN',
                            'Path not visible; absence cannot be confirmed');
                    }
                }
            } catch (e) {
                report(path, 'UNKNOWN', String(e));
            }
        });

        // 2. Build indicators
        console.log('\n[2] BUILD PROPERTY CHECKS');

        try {
            const fingerprint = String(Build.FINGERPRINT.value || '');
            const tags = String(Build.TAGS.value || '');
            const buildType = String(Build.TYPE.value || '');

            console.log('Fingerprint: ' + fingerprint);
            console.log('Build tags: ' + tags);
            console.log('Build type: ' + buildType);

            report(
                'test-keys build tag',
                tags.indexOf('test-keys') !== -1
                    ? 'DETECTED' : 'NOT DETECTED'
            );

            report(
                'dev-keys build tag',
                tags.indexOf('dev-keys') !== -1
                    ? 'DETECTED' : 'NOT DETECTED'
            );

            report(
                'userdebug build type',
                buildType === 'userdebug'
                    ? 'DETECTED' : 'NOT DETECTED'
            );

            report(
                'eng build type',
                buildType === 'eng'
                    ? 'DETECTED' : 'NOT DETECTED'
            );
        } catch (e) {
            report('Build properties', 'ERROR', String(e));
        }

        // 3. System properties
        console.log('\n[3] SYSTEM PROPERTY CHECKS');

        const properties = [
            'ro.secure',
            'ro.build.type',
            'ro.build.tags'
        ];

        try {
            report(
                'Build.IS_DEBUGGABLE',
                Build.IS_DEBUGGABLE.value ? 'DETECTED' : 'NOT DETECTED'
            );
        } catch (e) {
            report('Build.IS_DEBUGGABLE', 'ERROR', String(e));
        }

        properties.forEach(function (key) {
            try {
                const value = String(SystemProperties.get(key, ''));

                console.log(key + ': ' + value);

                if (key === 'ro.debuggable') {
                    report(
                        key + '=1',
                        value === '1' ? 'DETECTED' : 'NOT DETECTED'
                    );
                } else if (key === 'ro.build.type') {
                    report(
                        key + ' non-production build',
                        (value === 'userdebug' || value === 'eng')
                            ? 'DETECTED' : 'NOT DETECTED'
                    );
                } else if (key === 'ro.build.tags') {
                    report(
                        key + ' test/dev keys',
                        (value.indexOf('test-keys') !== -1 ||
                         value.indexOf('dev-keys') !== -1)
                            ? 'DETECTED' : 'NOT DETECTED'
                    );
                } else {
                    report(key + ' informational value', 'UNKNOWN',
                        'Not used alone to determine root');
                }
            } catch (e) {
                report(key, 'ERROR', String(e));
            }
        });

        // 4. Root management packages
        console.log('\n[4] ROOT MANAGEMENT PACKAGES');

        const packages = [
            'com.topjohnwu.magisk',
            'eu.chainfire.supersu',
            'com.noshufou.android.su',
            'com.koushikdutta.superuser',
            'me.weishu.kernelsu',
            'me.bmax.apatch'
        ];

        try {
            const ActivityThread =
                Java.use('android.app.ActivityThread');

            const app = ActivityThread.currentApplication();

            if (!app) {
                report('Application context', 'ERROR');
            } else {
                const pm = app.getPackageManager();

                packages.forEach(function (pkg) {
                    try {
                        pm.getPackageInfo(pkg, 0);
                        report(pkg, 'DETECTED', 'Package visible');
                    } catch (e) {
                        const message = String(e);

                        if (message.indexOf('NameNotFoundException') !== -1) {
                            report(pkg, 'NOT DETECTED',
                                'Package not visible to this application');
                        } else {
                            report(pkg, 'UNKNOWN',
                                'Package query failed: ' + message);
                        }
                    }
                });
            }
        } catch (e) {
            report('Package manager', 'ERROR', String(e));
        }

        // 5. Summary
        console.log('\n================================');
        console.log(' ROOT ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('Detected indicators: ' + detected);
        console.log('Not detected: ' + clear);
        console.log('Unknown: ' + unknown);
        console.log('Errors: ' + errors);

        console.log('\nImportant:');
        console.log('- Build indicators do not prove root access.');
        console.log('- Inaccessible paths are not confirmed absent.');
        console.log('- Package visibility may be restricted.');
        console.log('- This is an indicator assessment, not a root guarantee.');
        console.log('================================\n');
    });
}
