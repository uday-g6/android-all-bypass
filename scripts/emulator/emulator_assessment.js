import { Java, runJava, report } from '../core/runtime.js';

runJava('emulator', () => {
    const Build = Java.use('android.os.Build');

    const fields = [
        'FINGERPRINT', 'MODEL', 'MANUFACTURER',
        'BRAND', 'DEVICE', 'PRODUCT', 'HARDWARE'
    ];

    for (const field of fields) {
        try {
            report('emulator', 'Build.' + field, 'INFO', {
                value: String(Build[field].value)
            });
        } catch (_) {
            report('emulator', 'Build.' + field, 'UNKNOWN');
        }
    }

    const indicators = ['generic', 'goldfish', 'ranchu', 'sdk_gphone'];
    let matches = [];

    for (const field of fields) {
        try {
            const value = String(Build[field].value).toLowerCase();
            if (indicators.some(item => value.includes(item))) {
                matches.push(field + '=' + value);
            }
        } catch (_) {}
    }

    report('emulator', 'Emulator build indicators',
        matches.length ? 'FOUND' : 'NOT_FOUND', { matches });
});
