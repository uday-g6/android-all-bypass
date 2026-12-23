'use strict';

/*
 * Module 07: Authentication Security Assessment
 * Purpose: Identify authentication-related application classes.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 07 - AUTHENTICATION ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const pattern =
            /login|logon|auth|authentication|credential|session|signin|signout|password/i;

        let matches = 0;
        let errors = 0;

        console.log('[1] SEARCHING LOADED APPLICATION CLASSES\n');

        try {
            Java.enumerateLoadedClasses({
                onMatch: function (className) {
                    if (pattern.test(className)) {
                        console.log('[CANDIDATE] ' + className);
                        matches++;
                    }
                },
                onComplete: function () {
                    console.log('\nClass enumeration completed.');
                }
            });
        } catch (e) {
            console.log('[ERROR] Class enumeration: ' + e);
            errors++;
        }

        console.log('\n================================');
        console.log(' AUTHENTICATION SUMMARY');
        console.log('================================');
        console.log('Candidate classes: ' + matches);
        console.log('Inspection errors: ' + errors);
        console.log('\nThis is a discovery assessment only.');
        console.log('Validate authentication enforcement,');
        console.log('session expiry and credential handling');
        console.log('through authorized application tests.');
        console.log('No credentials or tokens are collected.');
        console.log('================================\n');
    });
}
