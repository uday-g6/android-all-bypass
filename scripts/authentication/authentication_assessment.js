import { Java, runJava, report, classAvailable } from '../core/runtime.js';

runJava('authentication', () => {
    const checks = [
        'android.hardware.biometrics.BiometricPrompt',
        'androidx.biometric.BiometricPrompt',
        'android.security.keystore.KeyGenParameterSpec',
        'java.security.KeyStore'
    ];

    for (const name of checks) {
        report('authentication', name,
            classAvailable(name) ? 'AVAILABLE' : 'NOT_FOUND');
    }

    try {
        const KeyStore = Java.use('java.security.KeyStore');
        const store = KeyStore.getInstance('AndroidKeyStore');
        store.load(null);
        report('authentication', 'Android Keystore provider', 'AVAILABLE');
    } catch (_) {
        report('authentication', 'Android Keystore provider', 'UNKNOWN');
    }
});
