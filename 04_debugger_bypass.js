'use strict';

/*
 * Module 04: Debugger Assessment
 * Purpose: Observe Android debugger status.
 * Runtime: Frida on an authorized Android test device.
 */

console.log('\n================================');
console.log(' MODULE 04 - DEBUGGER ASSESSMENT');
console.log('================================\n');

if (!Java.available) {
    console.log('[ERROR] Java runtime unavailable');
} else {
    Java.perform(function () {
        try {
            const Debug = Java.use('android.os.Debug');

            console.log('[1] DEBUGGER STATUS');

            const connected = Debug.isDebuggerConnected();
            console.log(
                '[RESULT] Debugger connected: ' + connected
            );

            const waiting = Debug.waitingForDebugger();
            console.log(
                '[RESULT] Waiting for debugger: ' + waiting
            );

            console.log('\n[2] INTERPRETATION');

            if (connected) {
                console.log('[OBSERVED] Debugger connection detected.');
            } else {
                console.log('[NOT OBSERVED] No debugger connection reported.');
            }

            if (waiting) {
                console.log('[OBSERVED] Application reports waiting for debugger.');
            } else {
                console.log('[NOT OBSERVED] Application is not waiting for debugger.');
            }

        } catch (e) {
            console.log('[ERROR] Debugger assessment failed: ' + e);
        }

        console.log('\n================================');
        console.log(' DEBUGGER ASSESSMENT COMPLETED');
        console.log('================================\n');
    });
}
