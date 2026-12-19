import Java from 'frida-java-bridge';
export { Java };

export const VERSION = '2.0.0';

export function report(category, check, status, details = {}) {
    send({
        type: 'android-mobile-security-toolkit',
        version: VERSION,
        category,
        check,
        status,
        details
    });
}

export function runJava(category, callback) {
    if (!Java.available) {
        report(category, 'Java runtime', 'UNKNOWN', {
            reason: 'Java runtime unavailable'
        });
        return;
    }

    Java.perform(() => {
        try {
            callback();
        } catch (error) {
            report(category, 'Module execution', 'ERROR', {
                message: String(error)
            });
        }
    });
}

export function classAvailable(name) {
    try {
        Java.use(name);
        return true;
    } catch (_) {
        return false;
    }
}

export function fileExists(path) {
    try {
        const File = Java.use('java.io.File');
        return File.$new(path).exists();
    } catch (_) {
        return false;
    }
}

export function readTextFile(path) {
    let reader = null;
    try {
        const File = Java.use('java.io.File');
        const Scanner = Java.use('java.util.Scanner');
        const file = File.$new(path);

        if (!file.exists()) return null;

        reader = Scanner.$new(file);
        reader.useDelimiter('\\A');
        return reader.hasNext() ? String(reader.next()) : '';
    } catch (_) {
        return null;
    } finally {
        if (reader !== null) {
            try { reader.close(); } catch (_) {}
        }
    }
}

export function inspectModules(patterns) {
    try {
        return Process.enumerateModules()
            .filter(module => patterns.some(pattern =>
                module.name.toLowerCase().includes(pattern)
            ))
            .map(module => module.name);
    } catch (_) {
        return [];
    }
}
