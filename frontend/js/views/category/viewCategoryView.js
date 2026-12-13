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

import {
    requestMethodsCategory,
} from "../../services/categoryService.js";

const DOM = {
    categoryTableHead: document.querySelector("#categoryTableHead"),
    categoryTableBody: document.querySelector("#categoryTableBody"),
};

const COLUMNS_TABLE_CATEGORY = [
    {
        name: "name",
        label: "Nome",
    },
    {
        name: "description",
        label: "Descrição",
    },
];

async function renderCategoryTable({ categoryTableHead, categoryTableBody }, fields) {
    console.info("Carregando tabela de categorias...");
    await renderTable(
        categoryTableHead,
        categoryTableBody,
        fields,
        {
            formUrl: "formCategory",
            reqFunctionGetAll: requestMethodsCategory.getAllCategories,
            reqFunctionDelete: requestMethodsCategory.deleteCategory,
        }
    );
    console.info("Tabela de categorias carregada!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "category", user: myUser }),
                loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "category" }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderCategoryTable(DOM, COLUMNS_TABLE_CATEGORY);
            });
        } catch (error) {
            console.error("Erro ao carregar a consulta de categorias: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
        }
    });
};

init();