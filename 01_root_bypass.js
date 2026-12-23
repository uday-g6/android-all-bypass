'use strict';

/*
 * Module 01: Android Root Assessment
 * Purpose: Read-only detection of root indicators.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 01 - ROOT ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const File = Java.use('java.io.File');
        const Build = Java.use('android.os.Build');

        let detected = 0;
        let clear = 0;
        let errors = 0;

        function report(label, status) {
            console.log('[' + status + '] ' + label);

            if (status === 'DETECTED') detected++;
            else if (status === 'NOT DETECTED') clear++;
            else errors++;
        }

        // 1. Common root-related filesystem indicators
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

        console.log('[1] FILESYSTEM CHECKS');

        paths.forEach(function (path) {
            try {
                const exists = File.$new(path).exists();

                report(
                    path,
                    exists ? 'DETECTED' : 'NOT DETECTED'
                );
            } catch (e) {
                report(path, 'ERROR');
            }
        });

        // 2. Build properties
        console.log('\n[2] BUILD PROPERTY CHECKS');

        try {
            const tags = String(Build.TAGS.value || '');

            console.log('Fingerprint: ' + Build.FINGERPRINT.value);
            console.log('Build tags: ' + tags);

            report(
                'test-keys build tag',
                tags.indexOf('test-keys') !== -1
                    ? 'DETECTED'
                    : 'NOT DETECTED'
            );
        } catch (e) {
            report('Build properties', 'ERROR');
        }

        // 3. Root management package checks
        console.log('\n[3] ROOT MANAGEMENT PACKAGES');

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

            if (app) {
                const pm = app.getPackageManager();

                packages.forEach(function (pkg) {
                    try {
                        pm.getPackageInfo(pkg, 0);
                        report(pkg, 'DETECTED');
                    } catch (e) {
                        report(pkg, 'NOT DETECTED');
                    }
                });
            } else {
                report('Application context', 'ERROR');
            }
        } catch (e) {
            report('Package manager', 'ERROR');
        }

        // 4. Summary
        console.log('\n================================');
        console.log(' ROOT ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('Detected indicators: ' + detected);
        console.log('Not detected: ' + clear);
        console.log('Errors: ' + errors);
        console.log('\nNote: No indicators detected does not');
        console.log('guarantee that the device is not rooted.');
        console.log('================================\n');
    });
}
