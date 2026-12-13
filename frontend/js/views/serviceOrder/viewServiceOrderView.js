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
    requestMethodsServiceOrder,
} from "../../services/serviceOrderService.js";

const DOM = {
    serviceOrderTableHead: document.querySelector("#serviceOrderTableHead"),
    serviceOrderTableBody: document.querySelector("#serviceOrderTableBody"),
};

const COLUMNS_TABLE_SERVICEORDER = [
    {
        name: "equipmentId",
        label: "Equipamento",
    },
    {
        name: "technicianId",
        label: "Técnico",
    },
    {
        name: "description",
        label: "Descrição",
    },
    {
        name: "priority",
        label: "Prioridade",
    },
    {
        name: "date",
        label: "Data",
    },
    {
        name: "status",
        label: "Status",
    },
];

async function renderServiceOrderTable({ serviceOrderTableHead, serviceOrderTableBody }, fields) {
    console.info("Carregando tabela de ordens de serviço...");
    await renderTable(
        serviceOrderTableHead,
        serviceOrderTableBody,
        fields,
        {
            formUrl: "formServiceOrder",
            reqFunctionGetAll: requestMethodsServiceOrder.getAllServiceOrders,
            reqFunctionDelete: requestMethodsServiceOrder.deleteServiceOrder,
        }
    );
    console.info("Tabela de ordens de serviço carregada!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "serviceOrder", user: myUser }),
                loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "serviceOrder" }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderServiceOrderTable(DOM, COLUMNS_TABLE_SERVICEORDER);
            });
        } catch (error) {
            console.error("Erro ao carregar a consulta de ordens de serviço: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
        }
    });
};

init();