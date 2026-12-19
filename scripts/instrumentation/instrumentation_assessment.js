import { report, inspectModules } from '../core/runtime.js';

const names = inspectModules([
    'frida', 'gum-js', 'gadget', 'xposed', 'substrate', 'lsposed'
]);

report('instrumentation', 'Loaded instrumentation-related modules',
    names.length ? 'FOUND' : 'NOT_FOUND', { modules: names });

report('instrumentation', 'Runtime inspection', 'INFO', {
    note: 'Module-name checks are incomplete and may produce false positives.'
});
