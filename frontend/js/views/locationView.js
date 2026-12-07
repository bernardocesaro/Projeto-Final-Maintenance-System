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
    getAllLocations,
} from "../services/locationService.js";

const DOM = {
    locationTableHead: document.querySelector("#locationTableHead"),
    locationTableBody: document.querySelector("#locationTableBody"),
};

const COLUMNS_TABLE_LOCATION = [
    { name: "Nome" },
    { name: "Descrição" },
    { name: "CEP" },
    { name: "Rua" },
    { name: "Número" },
    { name: "Complemento" },
    { name: "Bairro" },
    { name: "Cidade" },
    { name: "Estado" },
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
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "location", userRole: auth.currentUser?.role }),
        loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "location" }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html")
    ]).then(async () => {
        await renderLocationTable(DOM, COLUMNS_TABLE_LOCATION);
    });
};

init();

function loadLocationTableHead(locationTableHead, fields) {
    console.info("Carregando cabeçalho da tabela de locais...");
    locationTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    locationTableHead.appendChild(elementTableRow);
    console.info("Cabeçalho da tabela de locais carregado!");
};

function renderLocationTableBody(locationTableBody, locations) {
    console.info("Carregando os dados de locais...");
    locationTableBody.innerHTML = "";

    locations.forEach(location => {
        const elementTableRow = document.createElement("tr");
        
        const fieldValues = [
            location.name,
            location.description,
            location.cep,
            location.street,
            location.number,
            location.complement,
            location.neighborhood,
            location.city,
            location.state,
            "Ações"
        ];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        locationTableBody.appendChild(elementTableRow);
    });
    console.info("Dados de locais carregados!");
};

async function renderLocationTable({ locationTableHead, locationTableBody }, fields) {
    console.info("Carregando tabela de locais...");
    loadLocationTableHead(locationTableHead, fields);

    try {
        const locations = await getAllLocations();
        renderLocationTableBody(locationTableBody, locations);
    } catch (error) {
        console.error("Erro ao carregar os locais: ", error);
    }
    console.info("Tabela de locais carregada!");
};