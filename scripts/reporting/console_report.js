import { report } from '../core/runtime.js';

report('reporting', 'Console reporting', 'AVAILABLE', {
    version: '2.0.0',
    storage: 'none',
    note: 'Findings are emitted to the Frida host; no report file is written.'
});
