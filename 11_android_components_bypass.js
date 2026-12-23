'use strict';

/*
 * Module 11: Android Components Security Assessment
 * Purpose: Discover component APIs and review security controls.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 11 - ANDROID COMPONENTS');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const candidates = [
            'android.app.Activity',
            'android.app.Service',
            'android.content.BroadcastReceiver',
            'android.content.ContentProvider',
            'android.content.Intent',
            'android.content.pm.ActivityInfo',
            'android.content.pm.ServiceInfo',
            'android.content.pm.ProviderInfo'
        ];

        let found = 0;
        let missing = 0;

        console.log('[1] COMPONENT API DISCOVERY\n');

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

        console.log('\n[2] COMPONENT SECURITY REVIEW\n');

        const checks = [
            'Exported activities and intent filters',
            'Exported services and permission requirements',
            'Exported broadcast receivers',
            'Content provider read/write permissions',
            'Intent input validation',
            'PendingIntent mutability and access',
            'Deep link validation',
            'Component-level authorization',
            'Sensitive data in intent extras'
        ];

        checks.forEach(function (item, index) {
            console.log(
                '[REVIEW ' + (index + 1) + '] ' + item
            );
        });

        console.log('\n================================');
        console.log(' COMPONENT ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('Framework classes found: ' + found);
        console.log('Framework classes not found: ' + missing);
        console.log('Review areas: ' + checks.length);
        console.log('\nNote: Component discovery does not');
        console.log('establish whether a component is exported.');
        console.log('Verify the APK manifest and runtime behavior.');
        console.log('================================\n');
    });
}
