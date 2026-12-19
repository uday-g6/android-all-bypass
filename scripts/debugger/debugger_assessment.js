import { Java, runJava, report, readTextFile } from '../core/runtime.js';

runJava('debugger', () => {
    try {
        const Debug = Java.use('android.os.Debug');
        report('debugger', 'Java debugger connected', 'INFO', {
            connected: Boolean(Debug.isDebuggerConnected())
        });
    } catch (_) {
        report('debugger', 'Java debugger state', 'UNKNOWN');
    }

    const status = readTextFile('/proc/self/status');
    if (status !== null) {
        const match = status.match(/TracerPid:\s*(\d+)/);
        report('debugger', 'Linux TracerPid', 'INFO', {
            tracerPid: match ? Number(match[1]) : null
        });
    } else {
        report('debugger', 'Linux TracerPid', 'UNKNOWN');
    }
});
