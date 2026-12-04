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
    getAllCategories,
} from "../services/categoryService.js";

const DOM = {
    categoryTableHead: document.querySelector("#categoryTableHead"),
    categoryTableBody: document.querySelector("#categoryTableBody"),
};

const COLUMNS_TABLE_CATEGORY = [
    { name: "Nome" },
    { name: "Descrição" },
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

    await renderCategoryTable(DOM, COLUMNS_TABLE_CATEGORY);
}

init();

function loadCategoryTableHead(categoryTableHead, fields) {
    categoryTableHead.innerHTML = "";
    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHead = document.createElement("th");
        elementTableHead.textContent = field.name; 
        elementTableRow.appendChild(elementTableHead);
    });
    categoryTableHead.appendChild(elementTableRow);
};

function renderCategoryTableBody(categoryTableBody, categories) {
    categoryTableBody.innerHTML = "";

    categories.forEach(category => {
        const elementTableRow = document.createElement("tr");
        
        const fieldValues = [category.name,
                             category.description,
                             "Ações"];

        fieldValues.forEach(fieldValue => {
            const elementTableData = document.createElement("td");
            elementTableData.textContent = fieldValue ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });

        categoryTableBody.appendChild(elementTableRow);
    });
};

async function renderCategoryTable({ categoryTableHead, categoryTableBody }, fields) {
    loadCategoryTableHead(categoryTableHead, fields);

    try {
        const categories = await getAllCategories();
        renderCategoryTableBody(categoryTableBody, categories);
    } catch (error) {
        console.error("Erro ao carregar as categorias: ", error);
    }
};