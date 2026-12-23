'use strict';

/*
 * Module 09: API Security Assessment
 * Purpose: Discover networking and API framework classes.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 09 - API SECURITY ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const candidates = [
            'okhttp3.OkHttpClient',
            'okhttp3.Request',
            'okhttp3.Response',
            'retrofit2.Retrofit',
            'retrofit2.Call',
            'java.net.HttpURLConnection',
            'javax.net.ssl.HttpsURLConnection',
            'org.chromium.net.CronetEngine',
            'com.android.volley.RequestQueue'
        ];

        let found = 0;
        let missing = 0;
        let errors = 0;

        console.log('[1] NETWORKING FRAMEWORK DISCOVERY\n');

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

        console.log('\n[2] LOADED API-RELATED CLASSES\n');

        try {
            Java.enumerateLoadedClasses({
                onMatch: function (className) {
                    if (/okhttp|retrofit|volley|cronet|HttpURLConnection/i.test(className)) {
                        console.log('[CANDIDATE] ' + className);
                    }
                },
                onComplete: function () {
                    console.log('Class discovery completed.');
                }
            });
        } catch (e) {
            console.log('[ERROR] ' + e);
            errors++;
        }

        console.log('\n[3] MANUAL API SECURITY REVIEW\n');

        const checks = [
            'Authentication and authorization enforcement',
            'IDOR and BOLA testing',
            'Input validation and injection testing',
            'Rate limiting and abuse protection',
            'Sensitive information exposure',
            'TLS configuration',
            'HTTP method and content-type validation',
            'API error handling'
        ];

        checks.forEach(function (item) {
            console.log('[REVIEW REQUIRED] ' + item);
        });

        console.log('\n================================');
        console.log(' API ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('Frameworks found: ' + found);
        console.log('Frameworks not found: ' + missing);
        console.log('Inspection errors: ' + errors);
        console.log('Review areas: ' + checks.length);
        console.log('\nNo request bodies, credentials, or');
        console.log('authorization tokens are collected.');
        console.log('================================\n');
    });
}
