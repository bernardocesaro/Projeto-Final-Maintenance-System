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
    requestMethodsTechnician,
} from "../../services/technicianService.js";

const DOM = {
    technicianTableHead: document.querySelector("#technicianTableHead"),
    technicianTableBody: document.querySelector("#technicianTableBody"),
};

const COLUMNS_TABLE_TECHNICIAN = [
    {
        name: "name",
        label: "Nome",
    },
    {
        name: "cellphone",
        label: "Telefone",
    },
    {
        name: "email",
        label: "Email",
    },
    {
        name: "specialty",
        label: "Especialidade",
    },
    {
        name: "status",
        label: "Status",
    },
];

async function renderTechnicianTable({ technicianTableHead, technicianTableBody }, fields) {
    console.info("Carregando tabela de técnicos...");
    await renderTable(
        technicianTableHead,
        technicianTableBody,
        fields,
        {
            formUrl: "formTechnician",
            reqFunctionGetAll: requestMethodsTechnician.getAllTechnicians,
            reqFunctionDelete: requestMethodsTechnician.deleteTechnician,
        }
    );
    console.info("Tabela de técnicos carregada!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "technician", user: myUser }),
                loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "technician" }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderTechnicianTable(DOM, COLUMNS_TABLE_TECHNICIAN);
            });
        } catch (error) {
            console.error("Erro ao carregar a consulta de técnicos: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
        }
    });
};

init();