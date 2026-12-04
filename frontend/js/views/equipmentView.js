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

const COLUMNS_TABLE_ELEMENT = [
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
            window.location.href = "../../index.html";
            return
        }
    });

    await loadComponent("#footerPlaceholder", "../components/footerComponent.html");
    await loadComponent("#menuPlaceholder"  , "../components/menuComponent.html");
    await loadComponent("#searchPlaceholder", "../components/searchComponent.html");

    await renderEquipmentTable(DOM, COLUMNS_TABLE_ELEMENT);
}

init();

function loadEquipmentTableHead(equipmentTableHead, fields) {
    equipmentTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    equipmentTableHead.appendChild(elementTableRow);
};

function renderEquipmentTableBody(equipmentTableBody, equipments) {
    equipmentTableBody.innerHTML = "";

    equipments.forEach(equipment => {
        const elementTableRow = document.createElement("tr");
        
        const fieldValues = [equipment.name,
                             equipment.patrimony,
                             equipment.category,
                             equipment.location,
                             equipment.acquisitionDate,
                             equipment.status,
                             "Ações"];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        equipmentTableBody.appendChild(elementTableRow);
    });
};

async function renderEquipmentTable({ equipmentTableHead, equipmentTableBody }, fields) {
    loadEquipmentTableHead(equipmentTableHead, fields);

    try {
        const equipments = await getAllEquipments();
        renderEquipmentTableBody(equipmentTableBody, equipments);
    } catch (error) {
        console.error("Erro ao carregar os equipamentos: ", error);
    }
};