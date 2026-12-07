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
    getAllEquipments,
} from "../services/equipmentService.js";

const DOM = {
    equipmentTableHead: document.querySelector("#equipmentTableHead"),
    equipmentTableBody: document.querySelector("#equipmentTableBody"),
};

const COLUMNS_TABLE_EQUIPMENT = [
    { name: "Nome" },
    { name: "Patrimônio" },
    { name: "Categoria" },
    { name: "Local" },
    { name: "Data de Aquisição" },
    { name: "Status" },
    { name: "Ações" },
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
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "equipment", userRole: auth.currentUser?.role }),
        loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "equipment" }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html")
    ]).then(async () => {
        await renderEquipmentTable(DOM, COLUMNS_TABLE_EQUIPMENT);
    });
};

init();

function loadEquipmentTableHead(equipmentTableHead, fields) {
    console.info("Carregando cabeçalho da tabela de equipamentos...");
    equipmentTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    equipmentTableHead.appendChild(elementTableRow);
    console.info("Cabeçalho da tabela de equipamentos carregado!");
};

function renderEquipmentTableBody(equipmentTableBody, equipments) {
    console.info("Carregando os dados de equipamentos...");
    equipmentTableBody.innerHTML = "";

    equipments.forEach(equipment => {
        const elementTableRow = document.createElement("tr");
        
        const fieldValues = [
            equipment.name,
            equipment.patrimony,
            equipment.categoryId,
            equipment.locationId,
            equipment.acquisitionDate,
            equipment.status,
            "Ações"
        ];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        equipmentTableBody.appendChild(elementTableRow);
    });
    console.info("Dados de equipamentos carregados!");
};

async function renderEquipmentTable({ equipmentTableHead, equipmentTableBody }, fields) {
    console.info("Carregando tabela de equipamentos...");
    loadEquipmentTableHead(equipmentTableHead, fields);

    try {
        const equipments = await getAllEquipments();
        renderEquipmentTableBody(equipmentTableBody, equipments);
    } catch (error) {
        console.error("Erro ao carregar os equipamentos: ", error);
    }
    console.info("Tabela de equipamentos carregada!");
};