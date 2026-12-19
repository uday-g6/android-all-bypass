import Java from 'frida-java-bridge';

'use strict';

/*
 * Android Root & Runtime Audit
 * Frida JavaScript | Authorized testing only
 *
 * Read-only checks. This script does NOT hide root, bypass app protections,
 * modify system state, or defeat Play Integrity / hardware attestation.
 *
 * Output states:
 *   FOUND      - an indicator was observed
 *   NOT_FOUND  - the check ran and the indicator was not observed
 *   UNKNOWN    - the check could not be completed
 */

'use strict';

Java.perform(function () {
    const results = [];
    const startedAt = new Date().toISOString();

    function add(category, name, status, detail) {
        results.push({
            category: category,
            check: name,
            status: status,
            detail: String(detail)
        });

        const tag = status === 'FOUND' ? '[!]' :
                    status === 'UNKNOWN' ? '[?]' :
                    status === 'INFO' ? '[i]' : '[ ]';

        console.log(tag + ' ' + category + ' | ' + name + ' | ' + detail);
    }

    function checkProperty(SystemProperties, key, suspiciousValues) {
        try {
            const value = String(SystemProperties.get(key, ''));
            const normalized = value.toLowerCase();
            const found = suspiciousValues.some(function (candidate) {
                return normalized === candidate.toLowerCase();
            });

            const status = value === '' ? 'UNKNOWN' :
                found ? 'FOUND' : 'NOT_FOUND';

            add(
                'SYSTEM PROPERTY',
                key,
                status,
                value === '' ? '(empty or unavailable)' : 'value=' + value
            );
        } catch (error) {
            add('SYSTEM PROPERTY', key, 'UNKNOWN', error);
        }
    }

    function finish() {
        const summary = {
            tool: 'Android Root & Runtime Audit',
            version: '1.2.0',
            started_at: startedAt,
            completed_at: new Date().toISOString(),
            total_checks: results.length,
            found: results.filter(r => r.status === 'FOUND').length,
            not_found: results.filter(r => r.status === 'NOT_FOUND').length,
            unknown: results.filter(r => r.status === 'UNKNOWN').length,
            info: results.filter(r => r.status === 'INFO').length,
            results: results
        };

        console.log('\n========== AUDIT SUMMARY ==========');
        console.log('Checks:     ' + summary.total_checks);
        console.log('Found:      ' + summary.found);
        console.log('Not found:  ' + summary.not_found);
        console.log('Unknown:    ' + summary.unknown);
        console.log('Info:       ' + summary.info);
        // Available to a Frida host script through send()/on('message').
        send({
            type: 'android-root-audit',
            report: summary
        });
    }

    console.log('\n========================================');
    console.log(' ANDROID ROOT & RUNTIME AUDIT v1.2.0');
    console.log(' Read-only checks | Authorized testing');
    console.log('========================================\n');

    // 1. Build information
    try {
        const Build = Java.use('android.os.Build');

        [
            ['FINGERPRINT', Build.FINGERPRINT.value],
            ['TAGS', Build.TAGS.value],
            ['TYPE', Build.TYPE.value],
            ['MANUFACTURER', Build.MANUFACTURER.value],
            ['MODEL', Build.MODEL.value],
            ['DEVICE', Build.DEVICE.value],
            ['BRAND', Build.BRAND.value]
        ].forEach(function (entry) {
            const key = entry[0];
            const value = String(entry[1]);
            add('BUILD', key, 'INFO', value);
        });
    } catch (error) {
        add('BUILD', 'Build properties', 'UNKNOWN', error);
    }

    // 2. System properties
    try {
        const SystemProperties = Java.use('android.os.SystemProperties');

        checkProperty(SystemProperties, 'ro.debuggable', ['1']);
        checkProperty(SystemProperties, 'ro.secure', ['0']);
        checkProperty(SystemProperties, 'ro.build.type', ['eng', 'userdebug']);
        checkProperty(SystemProperties, 'ro.build.tags', ['test-keys']);
        checkProperty(SystemProperties, 'ro.boot.verifiedbootstate', ['orange']);
        checkProperty(SystemProperties, 'ro.boot.flash.locked', ['0']);
        checkProperty(SystemProperties, 'ro.boot.vbmeta.device_state', ['unlocked']);
    } catch (error) {
        add('SYSTEM PROPERTY', 'SystemProperties API', 'UNKNOWN', error);
    }

    // 3. Root-manager package visibility
    // Android 11+ package visibility restrictions may cause false negatives.
    try {
        const ActivityThread = Java.use('android.app.ActivityThread');
        const app = ActivityThread.currentApplication();

        if (app === null) {
            add('PACKAGE', 'Current application context', 'UNKNOWN',
                'Application context is not available yet.');
        } else {
            const pm = app.getPackageManager();
            const packages = [
                'com.topjohnwu.magisk',
                'me.weishu.kernelsu',
                'com.rifsxd.ksunext',
                'me.bmax.apatch',
                'eu.chainfire.supersu',
                'com.kingroot.kinguser'
            ];

            packages.forEach(function (packageName) {
                try {
                    pm.getPackageInfo(packageName, 0);
                    add('PACKAGE', packageName, 'FOUND',
                        'Package is visible to this application.');
                } catch (error) {
                    // NameNotFoundException can mean absent OR hidden by visibility rules.
                    add('PACKAGE', packageName, 'UNKNOWN',
                        'Not visible; may be absent or blocked by package-visibility rules.');
                }
            });
        }
    } catch (error) {
        add('PACKAGE', 'PackageManager inspection', 'UNKNOWN', error);
    }

    // 4. Common root-related file paths
    try {
        const File = Java.use('java.io.File');
        const paths = [
            '/system/bin/su',
            '/system/xbin/su',
            '/sbin/su',
            '/system/app/Superuser.apk',
            '/system/bin/.ext/.su',
            '/data/adb/magisk',
            '/data/adb/ksu',
            '/data/adb/ap',
            '/debug_ramdisk'
        ];

        paths.forEach(function (path) {
            try {
                const exists = File.$new(path).exists();
                add('FILE', path, exists ? 'FOUND' : 'NOT_FOUND',
                    exists ? 'Path exists and is visible.' :
                             'Path was not observed by this process.');
            } catch (error) {
                add('FILE', path, 'UNKNOWN', error);
            }
        });
    } catch (error) {
        add('FILE', 'File API', 'UNKNOWN', error);
    }

    // 5. Runtime details (informational, not proof of root)
    try {
        const System = Java.use('java.lang.System');
        ['java.vm.name', 'java.vm.version', 'java.version', 'os.arch'].forEach(function (key) {
            try {
                add('RUNTIME', key, 'INFO',
                    String(System.getProperty(key, 'unavailable')));
            } catch (error) {
                add('RUNTIME', key, 'UNKNOWN', error);
            }
        });
    } catch (error) {
        add('RUNTIME', 'Java runtime information', 'UNKNOWN', error);
    }

    // 6. Optional thread inspection is skipped for runtime compatibility.
    add(
        'INSTRUMENTATION',
        'Thread inspection',
        'INFO',
        'Skipped in this audit run.'
    );

    finish();
});
