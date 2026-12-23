'use strict';

/*
 * Module 05: Anti-Frida Detection Assessment
 * Purpose: Identify Frida-related runtime indicators.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 05 - FRIDA DETECTION ASSESSMENT');
console.log('================================\n');

const patterns = /frida|frida-agent|frida-gadget|gum-js-loop|gmain/i;

let matches = 0;
let errors = 0;

function report(name) {
    console.log('[INDICATOR] ' + name);
    matches++;
}

if (typeof Process === 'undefined') {
    console.log('[ERROR] Frida Process API unavailable');
} else {
    console.log('[1] PROCESS MODULE INSPECTION\n');

    try {
        Process.enumerateModules().forEach(function (module) {
            if (patterns.test(module.name) ||
                patterns.test(module.path)) {
                report(module.name + ' (' + module.path + ')');
            }
        });
    } catch (e) {
        console.log('[ERROR] Module inspection: ' + e);
        errors++;
    }

    console.log('\n[2] MEMORY MAP INSPECTION\n');

    try {
        Process.enumerateRanges('r--').forEach(function (range) {
            const details = [
                range.file ? range.file.path : '',
                range.protection || ''
            ].join(' ');

            if (patterns.test(details)) {
                report(details);
            }
        });
    } catch (e) {
        console.log('[INFO] Memory map inspection unavailable: ' + e);
        errors++;
    }
}

console.log('\n================================');
console.log(' FRIDA INDICATOR SUMMARY');
console.log('================================');
console.log('Indicators observed: ' + matches);
console.log('Inspection errors: ' + errors);

if (matches === 0) {
    console.log('No matching indicators observed.');
}

console.log('\nNote: This assessment runs inside Frida.');
console.log('It cannot independently establish whether');
console.log('an application detects or blocks Frida.');
console.log('================================\n');
