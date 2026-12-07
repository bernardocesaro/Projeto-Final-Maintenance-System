import {
    onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

import {
    auth,
} from "../firebase/firebase.js";

import {
    loadComponent,
} from "../components/components.js";

import {
    getAllUsers,
} from "../services/userService.js";

const DOM = {
    userTableHead: document.querySelector("#userTableHead"),
    userTableBody: document.querySelector("#userTableBody"),
};

const COLUMNS_TABLE_USER = [
    { name: "Nome" },
    { name: "Email" },
    { name: "Tipo" },
    { name: "Status" },
    { name: "Último Acesso" },
];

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
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "user" }),
        loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "user" }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html")
    ]).then(async () => {
        await renderUserTable(DOM, COLUMNS_TABLE_USER);
    });
};

init();

function loadUserTableHead(userTableHead, fields) {
    console.info("Carregando cabeçalho da tabela de usuários...");
    userTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    userTableHead.appendChild(elementTableRow);
    console.info("Cabeçalho da tabela de usuários carregado!");
};

function renderUserTableBody(userTableBody, users) {
    console.info("Carregando os dados de usuários...");
    userTableBody.innerHTML = "";

    users.forEach(user => {
        const elementTableRow = document.createElement("tr");

        const fieldValues = [
            user.name,
            user.email,
            user.role,
            user.status,
            user.lastAccess
        ];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        userTableBody.appendChild(elementTableRow);
    });
    console.info("Dados de usuários carregados!");
};

async function renderUserTable({ userTableHead, userTableBody }, fields) {
    console.info("Carregando tabela de usuários...");
    loadUserTableHead(userTableHead, fields);

    try {
        const users = await getAllUsers();
        renderUserTableBody(userTableBody, users);
    } catch (error) {
        console.error("Erro ao carregar os usuários: ", error);
    }
    console.info("Tabela de usuários carregada!");
};