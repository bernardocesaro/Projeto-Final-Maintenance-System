import {
    onAuthStateChanged,
    signOut,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

import {
    auth,
} from "../../firebase/firebase.js";

import {
    loadComponent,
} from "../../components/components.js";

import {
    renderTable,
} from "../../components/viewRendererComponent.js";

import {
    requestMethodsUser,
} from "../../services/userService.js";

const DOM = {
    userTableHead: document.querySelector("#userTableHead"),
    userTableBody: document.querySelector("#userTableBody"),
};

const COLUMNS_TABLE_USER = [
    {
        name: "name",
        label: "Nome",
    },
    {
        name: "email",
        label: "Email",
    },
    {
        name: "role",
        label: "Tipo",
    },
    {
        name: "status",
        label: "Status",
    },
    {
        name: "lastAccess",
        label: "Último Acesso",
    },
];

async function renderUserTable({ userTableHead, userTableBody }, fields) {
    console.info("Carregando tabela de usuários...");
    await renderTable(
        userTableHead,
        userTableBody,
        fields,
        {
            formUrl: "formUser",
            reqFunctionGetAll: requestMethodsUser.getAllUsers,
            reqFunctionDelete: requestMethodsUser.deleteUser,
        }
    );
    console.info("Tabela de usuários carregada!");
};

async function init() {
    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            console.warn("Usuário não autenticado! Redirecionando para a página de login...");
            window.location.href = "../../../index.html";
            return;
        }

        try {
            const myUser = await requestMethodsUser.getMyUser();
        
            console.info("Carregando componentes do sistema...");
            Promise.all([
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "user", user: myUser }),
                loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "user" }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderUserTable(DOM, COLUMNS_TABLE_USER);
            });
        } catch (error) {
            console.error("Erro ao carregar a consulta de usuários: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
        }
    });
};

init();