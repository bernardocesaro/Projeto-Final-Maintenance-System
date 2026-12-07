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
    getAllServiceOrders,
} from "../services/serviceOrderService.js";

const DOM = {
    serviceOrderTableHead: document.querySelector("#serviceOrderTableHead"),
    serviceOrderTableBody: document.querySelector("#serviceOrderTableBody"),
};

const COLUMNS_TABLE_SERVICE_ORDER = [
    { name: "Equipamento" },
    { name: "Técnico" },
    { name: "Descrição" },
    { name: "Prioridade" },
    { name: "Data" },
    { name: "Status" },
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
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "serviceOrder", userRole: auth.currentUser?.role }),
        loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "serviceOrder" }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html")
    ]).then(async () => {
        await renderServiceOrderTable(DOM, COLUMNS_TABLE_SERVICE_ORDER);
    });
};

init();

function loadServiceOrderTableHead(serviceOrderTableHead, fields) {
    console.info("Carregando cabeçalho da tabela de ordens de serviço...");
    serviceOrderTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    serviceOrderTableHead.appendChild(elementTableRow);
    console.info("Cabeçalho da tabela de ordens de serviço carregado!");
};

function renderServiceOrderTableBody(serviceOrderTableBody, serviceOrders) {
    console.info("Carregando os dados de ordens de serviço...");
    serviceOrderTableBody.innerHTML = "";

    serviceOrders.forEach(serviceOrder => {
        const elementTableRow = document.createElement("tr");
        
        const fieldValues = [
            serviceOrder.equipmentId,
            serviceOrder.technicianId,
            serviceOrder.description,
            serviceOrder.priority,
            serviceOrder.date,
            serviceOrder.status
        ];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        serviceOrderTableBody.appendChild(elementTableRow);
    });
    console.info("Dados de ordens de serviço carregados!");
};

async function renderServiceOrderTable({ serviceOrderTableHead, serviceOrderTableBody }, fields) {
    console.info("Carregando tabela de ordens de serviço...");
    loadServiceOrderTableHead(serviceOrderTableHead, fields);

    try {
        const serviceOrders = await getAllServiceOrders();
        renderServiceOrderTableBody(serviceOrderTableBody, serviceOrders);
    } catch (error) {
        console.error("Erro ao carregar as ordens de serviço: ", error);
    }
    console.info("Tabela de ordens de serviço carregada!");
};