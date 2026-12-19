import { runJava, report, classAvailable } from '../core/runtime.js';

runJava('application', () => {
    const checks = [
        'android.webkit.WebView',
        'android.webkit.WebSettings',
        'android.content.ContentProvider',
        'android.app.Activity',
        'android.app.Service',
        'android.content.BroadcastReceiver'
    ];

    for (const name of checks) {
        report('application', name,
            classAvailable(name) ? 'AVAILABLE' : 'NOT_FOUND');
    }

    report('application', 'Manifest component review', 'INFO', {
        note: 'Exported-component and permission checks require APK manifest analysis.'
    });
});
