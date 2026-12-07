import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

import {
    auth,
} from "../firebase/firebase.js";

import {
    loadComponent,
} from "../components/components.js";

const DOM = {
    formLogin: document.querySelector("#formLogin"),
    inputEmailFormLogin: document.querySelector("#inputEmailFormLogin"),
    inputPasswordFormLogin: document.querySelector("#inputPasswordFormLogin"),
    btnSubmitFormLogin: document.querySelector('#btnSubmitFormLogin'),
    feedback: document.querySelector("#feedback"),
};

const authErrorMessages = {
    "auth/invalid-credential": "E-mail ou senha incorretos!",
    "auth/invalid-email": "E-mail inválido!",
    "auth/email-already-in-use": "Este e-mail já está cadastrado!",
    "auth/weak-password": "A senha deve ter pelo menos 6 caracteres!",
    "auth/user-disabled": "Esta conta foi desativada!",
    "auth/user-not-found": "Usuário não encontrado!",
    "auth/too-many-requests": "Muitas tentativas! Aguarde alguns minutos e tente novamente.",
    "auth/network-request-failed": "Falha de conexão! Verifique sua internet.",
};

let isSubmitting = false;

async function init() {
    onAuthStateChanged(auth, (user) => {
        if (user && !isSubmitting) {
            console.warn("Usuário autenticado! Redirecionando para a dashboard...");
            window.location.href = "pages/dashboard/dashboard.html";
            return;
        }
    });

    console.info("Carregando componentes do sistema...");
    Promise.all([
        loadComponent("#footerPlaceholder", "pages/components/footerComponent.html")
    ]);
};

init();

function getAuthErrorMessage(error, fallback) {
    return authErrorMessages[error.code] || fallback;
};

DOM.formLogin.addEventListener("submit", async (event)=> {
    event.preventDefault();
    
    const email    = DOM.inputEmailFormLogin.value.trim();
    const password = DOM.inputPasswordFormLogin.value;

    isSubmitting = true;
    if (DOM.btnSubmitFormLogin) {
        DOM.btnSubmitFormLogin.disabled = true;
    }

    console.info("Validando acesso...");
    DOM.feedback.textContent = "Validando acesso...";
    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "pages/dashboard/dashboard.html";
    } catch (error) {
        console.error("Falha no login", error.code);
        DOM.feedback.textContent = getAuthErrorMessage(error, "Não foi possível entrar! Verifique suas credenciais e tente novamente.");
    } finally {
        isSubmitting = false;
        if (DOM.btnSubmitFormLogin) {
            DOM.btnSubmitFormLogin.disabled = false;
        }
    }
});