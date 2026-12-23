'use strict';

/*
 * Module 03: SSL Pinning Assessment
 * Purpose: Identify common TLS and certificate-pinning classes.
 * Runtime: Frida on an authorized Android test device.
 * This module does not modify certificate validation.
 */

console.log('\n================================');
console.log(' MODULE 03 - SSL PINNING ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const candidates = [
            'okhttp3.CertificatePinner',
            'com.squareup.okhttp.CertificatePinner',
            'javax.net.ssl.X509TrustManager',
            'javax.net.ssl.X509ExtendedTrustManager',
            'javax.net.ssl.HostnameVerifier',
            'javax.net.ssl.SSLContext',
            'com.android.org.conscrypt.TrustManagerImpl',
            'org.conscrypt.TrustManagerImpl',
            'com.android.org.conscrypt.OpenSSLSocketImpl'
        ];

        let found = 0;
        let missing = 0;
        let errors = 0;

        function report(name, status) {
            console.log('[' + status + '] ' + name);

            if (status === 'FOUND') found++;
            else if (status === 'NOT FOUND') missing++;
            else errors++;
        }

        console.log('[1] CHECKING TLS CLASS AVAILABILITY\n');

        candidates.forEach(function (className) {
            try {
                Java.use(className);
                report(className, 'FOUND');
            } catch (e) {
                report(className, 'NOT FOUND');
            }
        });

        console.log('\n[2] LOADED TLS-RELATED CLASSES\n');

        try {
            Java.enumerateLoadedClasses({
                onMatch: function (className) {
                    if (/CertificatePinner|TrustManager|HostnameVerifier|Conscrypt/i.test(className)) {
                        console.log('[LOADED] ' + className);
                    }
                },
                onComplete: function () {
                    console.log('\nClass enumeration completed.');
                }
            });
        } catch (e) {
            console.log('[ERROR] ' + e);
            errors++;
        }

        console.log('\n================================');
        console.log(' SSL ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('Classes found: ' + found);
        console.log('Classes not found: ' + missing);
        console.log('Errors: ' + errors);
        console.log('\nClass presence alone does not prove');
        console.log('that certificate pinning is enabled.');
        console.log('================================\n');
    });
}
