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
    getAllTechnicians,
} from "../services/technicianService.js";

const DOM = {
    technicianTableHead: document.querySelector("#technicianTableHead"),
    technicianTableBody: document.querySelector("#technicianTableBody"),
};

const COLUMNS_TABLE_TECHNICIAN = [
    { name: "Nome" },
    { name: "Telefone" },
    { name: "Email" },
    { name: "Especialidade" },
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
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "technician", userRole: auth.currentUser?.role }),
        loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "technician" }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html")
    ]).then(async () => {
        await renderTechnicianTable(DOM, COLUMNS_TABLE_TECHNICIAN);
    });
};

init();

function loadTechnicianTableHead(technicianTableHead, fields) {
    console.info("Carregando cabeçalho da tabela de técnicos...");
    technicianTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    technicianTableHead.appendChild(elementTableRow);
    console.info("Cabeçalho da tabela de técnicos carregado!");
};

function renderTechnicianTableBody(technicianTableBody, technicians) {
    console.info("Carregando os dados de técnicos...");
    technicianTableBody.innerHTML = "";

    technicians.forEach(technician => {
        const elementTableRow = document.createElement("tr");

        const fieldValues = [
            technician.name,
            technician.cellphone,
            technician.email,
            technician.specialty
        ];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        technicianTableBody.appendChild(elementTableRow);
    });
    console.info("Dados de técnicos carregados!");
};

async function renderTechnicianTable({ technicianTableHead, technicianTableBody }, fields) {
    console.info("Carregando tabela de técnicos...");
    loadTechnicianTableHead(technicianTableHead, fields);

    try {
        const technicians = await getAllTechnicians();
        renderTechnicianTableBody(technicianTableBody, technicians);
    } catch (error) {
        console.error("Erro ao carregar os técnicos: ", error);
    }
    console.info("Tabela de técnicos carregada!");
};