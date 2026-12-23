'use strict';

/*
 * Module 06: Biometric Security Assessment
 * Purpose: Observe Android biometric API usage.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 06 - BIOMETRIC ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const candidates = [
            'android.hardware.biometrics.BiometricPrompt',
            'androidx.biometric.BiometricPrompt',
            'android.hardware.fingerprint.FingerprintManager',
            'androidx.biometric.BiometricManager'
        ];

        let found = 0;
        let missing = 0;

        console.log('[1] BIOMETRIC API AVAILABILITY\n');

        candidates.forEach(function (className) {
            try {
                Java.use(className);
                console.log('[FOUND] ' + className);
                found++;
            } catch (e) {
                console.log('[NOT FOUND] ' + className);
                missing++;
            }
        });

        console.log('\n[2] LOADED BIOMETRIC CLASSES\n');

        Java.enumerateLoadedClasses({
            onMatch: function (className) {
                if (/BiometricPrompt|FingerprintManager|BiometricManager/i.test(className)) {
                    console.log('[LOADED] ' + className);
                }
            },
            onComplete: function () {
                console.log('\nClass enumeration completed.');
            }
        });

        console.log('\n================================');
        console.log(' BIOMETRIC ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('API classes found: ' + found);
        console.log('API classes not found: ' + missing);
        console.log('\nClass presence does not prove that');
        console.log('biometric authentication is securely');
        console.log('implemented or enforced.');
        console.log('================================\n');
    });
}
