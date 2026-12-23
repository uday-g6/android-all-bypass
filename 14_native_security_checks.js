'use strict';

/*
 * Module 14: Native Security Assessment
 * Purpose: Discover native security-related libraries and exports.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 14 - NATIVE SECURITY');
console.log('================================\n');

if (typeof Process === 'undefined') {
    console.log('[ERROR] Frida Process API unavailable');
} else {
    const libraryPattern =
        /ssl|crypto|security|integrity|native|guard|protect|root|anti/i;

    const symbolPattern =
        /root|debug|frida|tamper|integrity|ssl|crypto|certificate|verify/i;

    let libraries = 0;
    let symbols = 0;
    let errors = 0;

    console.log('[1] LOADED NATIVE LIBRARIES\n');

    try {
        Process.enumerateModules().forEach(function (module) {
            if (libraryPattern.test(module.name)) {
                console.log('[LIBRARY] ' + module.name);
                console.log('  Path: ' + module.path);
                libraries++;
            }
        });
    } catch (e) {
        console.log('[ERROR] Library enumeration: ' + e);
        errors++;
    }

    console.log('\n[2] SECURITY-RELATED EXPORTS\n');

    try {
        Process.enumerateModules().forEach(function (module) {
            try {
                module.enumerateExports().forEach(function (item) {
                    if (symbolPattern.test(item.name)) {
                        console.log(
                            '[EXPORT] ' +
                            module.name + ' -> ' + item.name
                        );
                        symbols++;
                    }
                });
            } catch (e) {
                errors++;
            }
        });
    } catch (e) {
        console.log('[ERROR] Export enumeration: ' + e);
        errors++;
    }

    console.log('\n================================');
    console.log(' NATIVE SECURITY SUMMARY');
    console.log('================================');
    console.log('Candidate libraries: ' + libraries);
    console.log('Candidate exports: ' + symbols);
    console.log('Inspection errors: ' + errors);
    console.log('\nExport names are indicators only.');
    console.log('They do not establish vulnerability.');
    console.log('================================\n');
}
