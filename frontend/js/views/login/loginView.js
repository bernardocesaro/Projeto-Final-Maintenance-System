import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

import {
    auth,
} from "../../firebase/firebase.js";

import {
    loadComponent,
} from "../../components/components.js";

import {
    requestMethodsUser,
} from "../../services/userService.js";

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

async function validateAndRedirect() {
    await requestMethodsUser.getMyUser();
    window.location.href = "pages/dashboard/dashboard.html";
};

async function init() {
    onAuthStateChanged(auth, async (user) => {
        if (user && !isSubmitting) {
            console.warn("Autenticando usuário! Redirecionando para a dashboard...");
            try {
                await validateAndRedirect();
                return;
            } catch (error) {
                console.error("Sessão inválida no servidor:", error.message);
                await signOut(auth);
            }           
        }
    });

    console.info("Carregando componentes do sistema...");
    Promise.all([
        loadComponent("#footerPlaceholder", "pages/components/footerComponent.html"),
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
        await validateAndRedirect();
    } catch (error) {
        if (auth.currentUser) {
            await signOut(auth);
        }

        console.error("Falha no login: ", error);
        const message = error.code ? getAuthErrorMessage(error, "Não foi possível entrar! Verifique suas credenciais e tente novamente.") : error.message;
        DOM.feedback.textContent = message;
    } finally {
        isSubmitting = false;
        if (DOM.btnSubmitFormLogin) {
            DOM.btnSubmitFormLogin.disabled = false;
        }
    }
});