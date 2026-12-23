'use strict';

/*
 * Android Comprehensive Root Assessment
 * Frida-based, read-only security assessment.
 * Use only on authorized test devices.
 */

console.log('\n======================================');
console.log(' ANDROID ROOT SECURITY ASSESSMENT');
console.log('======================================\n');

if (!Java.available) {
    console.log('[!] Android Java runtime unavailable');
} else {
    Java.perform(function () {

        const File = Java.use('java.io.File');
        const Build = Java.use('android.os.Build');

        let observed = 0;
        let notObserved = 0;
        let unknown = 0;

        function result(name, state) {
            console.log('[' + state + '] ' + name);

            if (state === 'OBSERVED') observed++;
            else if (state === 'NOT OBSERVED') notObserved++;
            else unknown++;
        }

        console.log('\n[1] ROOT FILESYSTEM INDICATORS\n');

        const paths = [
            '/system/bin/su',
            '/system/xbin/su',
            '/sbin/su',
            '/system/su',
            '/system/bin/.ext/.su',
            '/system/app/Superuser.apk',
            '/system/priv-app/Superuser.apk',
            '/data/adb/magisk',
            '/data/adb/ksu',
            '/data/adb/ap',
            '/sbin/.magisk',
            '/debug_ramdisk'
        ];

        paths.forEach(function (path) {
            try {
                result(
                    path,
                    File.$new(path).exists()
                        ? 'OBSERVED'
                        : 'NOT OBSERVED'
                );
            } catch (e) {
                result(path, 'UNKNOWN');
            }
        });

        console.log('\n[2] BUILD INFORMATION\n');

        try {
            console.log('Fingerprint: ' + Build.FINGERPRINT.value);
            console.log('Model: ' + Build.MODEL.value);
            console.log('Manufacturer: ' + Build.MANUFACTURER.value);
            console.log('Device: ' + Build.DEVICE.value);
            console.log('Hardware: ' + Build.HARDWARE.value);

            const tags = String(Build.TAGS.value || '');

            result(
                'Build test-keys',
                tags.includes('test-keys')
                    ? 'OBSERVED'
                    : 'NOT OBSERVED'
            );
        } catch (e) {
            result('Build information', 'UNKNOWN');
        }

        console.log('\n[3] ROOT MANAGEMENT PACKAGES\n');

        try {
            const ActivityThread = Java.use(
                'android.app.ActivityThread'
            );

            const app = ActivityThread.currentApplication();

            if (app) {
                const pm = app.getPackageManager();

                const packages = [
                    'com.topjohnwu.magisk',
                    'eu.chainfire.supersu',
                    'com.noshufou.android.su',
                    'com.koushikdutta.superuser',
                    'me.weishu.kernelsu',
                    'me.bmax.apatch'
                ];

                packages.forEach(function (pkg) {
                    try {
                        pm.getPackageInfo(pkg, 0);
                        result(pkg, 'OBSERVED');
                    } catch (e) {
                        result(pkg, 'NOT OBSERVED');
                    }
                });
            } else {
                result('Application context', 'UNKNOWN');
            }
        } catch (e) {
            result('Package inspection', 'UNKNOWN');
        }

        console.log('\n======================================');
        console.log(' ASSESSMENT SUMMARY');
        console.log('======================================');
        console.log('Observed indicators: ' + observed);
        console.log('Not observed: ' + notObserved);
        console.log('Unknown: ' + unknown);
        console.log('\nAssessment completed.');
        console.log('Absence of indicators does not prove');
        console.log('that a device is not rooted.');
        console.log('======================================\n');
    });
}
