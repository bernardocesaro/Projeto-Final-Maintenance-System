import {
    onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

import {
    auth,
} from "../firebase/firebase.js";

import {
    loadComponent,
} from "../components/components.js";

async function init() {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            console.warn("Usuário não autenticado! Redirecionando para a página de login...");
            window.location.href = "../../index.html";
            return;
        }
    });

    console.info("Carregando componentes do sistema...");
    Promise.all([
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html", { page: "dashboard", userRole: auth.currentUser?.role }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html")
    ]);
};

init();