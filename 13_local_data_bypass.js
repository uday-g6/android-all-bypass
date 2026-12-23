'use strict';

/*
 * Module 13: Local Data Security Assessment
 * Purpose: Discover Android local-storage APIs.
 * Runtime: Frida on an authorized Android test device.
 * Does not read stored values or credentials.
 */

console.log('\n================================');
console.log(' MODULE 13 - LOCAL DATA ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const candidates = [
            'android.content.SharedPreferences',
            'android.content.SharedPreferences$Editor',
            'android.database.sqlite.SQLiteDatabase',
            'android.database.sqlite.SQLiteOpenHelper',
            'android.util.AtomicFile',
            'android.security.keystore.KeyGenParameterSpec',
            'javax.crypto.Cipher',
            'java.io.File'
        ];

        let found = 0;
        let missing = 0;
        let errors = 0;

        console.log('[1] STORAGE API DISCOVERY\n');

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

        console.log('\n[2] LOADED STORAGE-RELATED CLASSES\n');

        try {
            Java.enumerateLoadedClasses({
                onMatch: function (className) {
                    if (/SharedPreferences|SQLiteDatabase|SQLiteOpenHelper|RoomDatabase|DataStore/i.test(className)) {
                        console.log('[CANDIDATE] ' + className);
                    }
                },
                onComplete: function () {
                    console.log('Class enumeration completed.');
                }
            });
        } catch (e) {
            console.log('[ERROR] ' + e);
            errors++;
        }

        console.log('\n[3] MANUAL STORAGE SECURITY REVIEW\n');

        [
            'SharedPreferences sensitive-data handling',
            'SQLite database protection',
            'Internal and external file permissions',
            'Android Keystore key usage',
            'Sensitive data encryption at rest',
            'Backup and data extraction configuration',
            'Temporary file cleanup',
            'Logging of sensitive information'
        ].forEach(function (item) {
            console.log('[REVIEW REQUIRED] ' + item);
        });

        console.log('\n================================');
        console.log(' LOCAL DATA ASSESSMENT SUMMARY');
        console.log('================================');
        console.log('Classes found: ' + found);
        console.log('Classes not found: ' + missing);
        console.log('Inspection errors: ' + errors);
        console.log('\nNo stored values or credentials');
        console.log('were collected by this module.');
        console.log('================================\n');
    });
}
