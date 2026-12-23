'use strict';

/*
 * Module 02: Android Emulator Assessment
 * Purpose: Identify common emulator indicators.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 02 - EMULATOR ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        const Build = Java.use('android.os.Build');

        let detected = 0;
        let notDetected = 0;
        let errors = 0;

        function report(label, status) {
            console.log('[' + status + '] ' + label);

            if (status === 'DETECTED') detected++;
            else if (status === 'NOT DETECTED') notDetected++;
            else errors++;
        }

        console.log('[1] ANDROID BUILD INFORMATION\n');

        let fingerprint = '';
        let model = '';
        let manufacturer = '';
        let brand = '';
        let device = '';
        let hardware = '';
        let product = '';

        try {
            fingerprint = String(Build.FINGERPRINT.value || '');
            model = String(Build.MODEL.value || '');
            manufacturer = String(Build.MANUFACTURER.value || '');
            brand = String(Build.BRAND.value || '');
            device = String(Build.DEVICE.value || '');
            hardware = String(Build.HARDWARE.value || '');
            product = String(Build.PRODUCT.value || '');

            console.log('Fingerprint: ' + fingerprint);
            console.log('Model: ' + model);
            console.log('Manufacturer: ' + manufacturer);
            console.log('Brand: ' + brand);
            console.log('Device: ' + device);
            console.log('Hardware: ' + hardware);
            console.log('Product: ' + product);
        } catch (e) {
            report('Build properties', 'ERROR');
        }

        console.log('\n[2] EMULATOR INDICATORS\n');

        const indicators = [
            ['Fingerprint', fingerprint, /generic|unknown|emulator/i],
            ['Model', model, /sdk|emulator|virtual/i],
            ['Manufacturer', manufacturer, /genymotion|unknown/i],
            ['Brand', brand, /generic/i],
            ['Device', device, /generic|emulator/i],
            ['Hardware', hardware, /goldfish|ranchu|vbox/i],
            ['Product', product, /sdk|emulator|simulator/i]
        ];

        indicators.forEach(function (item) {
            try {
                const matched = item[2].test(item[1]);

                report(
                    item[0] + ' pattern',
                    matched ? 'DETECTED' : 'NOT DETECTED'
                );
            } catch (e) {
                report(item[0] + ' pattern', 'ERROR');
            }
        });

        console.log('\n[3] SUMMARY\n');
        console.log('Detected indicators: ' + detected);
        console.log('Not detected: ' + notDetected);
        console.log('Errors: ' + errors);

        console.log('\nNote: Individual emulator indicators');
        console.log('are not definitive proof of emulation.');
        console.log('Physical devices can share some values.');
        console.log('================================\n');
    });
}
