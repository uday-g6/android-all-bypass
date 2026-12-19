import { Java, runJava, report, fileExists, classAvailable } from '../core/runtime.js';

runJava('root', () => {
    const paths = [
        '/system/bin/su', '/system/xbin/su',
        '/sbin/su', '/system/app/Superuser.apk',
        '/data/adb/magisk', '/debug_ramdisk'
    ];

    for (const path of paths) {
        report('root', path, fileExists(path) ? 'FOUND' : 'NOT_FOUND');
    }

    const packages = [
        'com.topjohnwu.magisk',
        'eu.chainfire.supersu',
        'com.koushikdutta.superuser'
    ];

    let context = null;
    try {
        context = Java.use('android.app.ActivityThread').currentApplication();
    } catch (_) {}

    for (const name of packages) {
        let visible = false;
        if (context !== null) {
            try {
                context.getPackageManager().getPackageInfo(name, 0);
                visible = true;
            } catch (_) {}
        }
        report('root', 'Root manager package: ' + name,
            visible ? 'FOUND' : 'NOT_VISIBLE');
    }

    report('root', 'Root indicator assessment', 'INFO', {
        note: 'Indicators are not definitive proof of root status.'
    });
});
