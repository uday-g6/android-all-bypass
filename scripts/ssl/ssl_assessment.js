import { Java, runJava, report, classAvailable } from '../core/runtime.js';

runJava('ssl', () => {
    const classes = [
        'javax.net.ssl.X509TrustManager',
        'javax.net.ssl.HostnameVerifier',
        'javax.net.ssl.SSLContext',
        'javax.net.ssl.HttpsURLConnection',
        'com.android.org.conscrypt.TrustManagerImpl',
        'okhttp3.CertificatePinner',
        'okhttp3.OkHttpClient'
    ];

    for (const name of classes) {
        report('ssl', name, classAvailable(name) ? 'AVAILABLE' : 'NOT_FOUND');
    }

    try {
        const policy = Java.use('android.security.NetworkSecurityPolicy')
            .getInstance();
        report('ssl', 'Global cleartext traffic policy', 'INFO', {
            permitted: Boolean(policy.isCleartextTrafficPermitted())
        });
    } catch (_) {
        report('ssl', 'Cleartext policy', 'UNKNOWN');
    }

    report('ssl', 'Certificate pinning assessment', 'INFO', {
        note: 'Class presence does not establish whether pinning is enforced.'
    });
});
