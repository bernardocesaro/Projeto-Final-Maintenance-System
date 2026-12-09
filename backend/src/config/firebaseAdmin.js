const {
    getApps,
    initializeApp,
    cert,
} = require("firebase-admin/app");

const {
    getAuth,
} = require("firebase-admin/auth");

if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    throw new Error("A variável de ambiente FIREBASE_SERVICE_ACCOUNT não foi definida!");
}

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

const firebaseApp = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
    });

const firebaseAdminAuth = getAuth(firebaseApp);

module.exports = firebaseAdminAuth;