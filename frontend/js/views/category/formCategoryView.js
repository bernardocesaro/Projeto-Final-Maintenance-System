import {
    onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

import {
    auth,
} from "../../firebase/firebase.js";

import {
    loadComponent,
} from "../../components/components.js";

import {
    renderForm,
} from "../../components/formRendererComponent.js";

import {
    createCategory,
    updateCategory,
    deleteCategory,
} from "../../services/categoryService.js";

const DOM = {
    formCategory: document.querySelector("#formCategory"),
    btnCancelFormCategory: document.querySelector('#btnCancelFormCategory'),
    btnSubmitFormCategory: document.querySelector('#btnSubmitFormCategory'),
    btnDeleteFormCategory: document.querySelector('#btnDeleteFormCategory'),
    feedback: document.querySelector("#feedback"),
    formFieldsCategory: document.querySelector("#formFieldsCategory"),
};

const FIELDS_TABLE_CATEGORY = [
    {
        name: "name",
        id: "inputNameFormCategory",
        tag: "input",
        type: "text",
        required: true,
        label: "Nome",
        placeholder: "Digite o nome da categoria",
    },
    {
        name: "description",
        id: "inputDescriptionFormCategory",
        tag: "textarea",
        row: "3",
        required: false,
        label: "Descrição",
        placeholder: "Digite a descrição da categoria",
    },
];

DOM.btnCancelFormCategory.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formCategory.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.formCategory.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData     = new FormData(DOM.formCategory);
    const categoryData = Object.fromEntries(formData.entries());

    try {
        if (DOM.btnSubmitFormCategory.textContent === "Salvar") {
            await createCategory(categoryData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Categoria criada com sucesso!";
        } else if (DOM.btnSubmitFormCategory.textContent === "Atualizar") {
            await updateCategory(categoryData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Categoria atualizada com sucesso!";
        }
    } catch (error) {
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnDeleteFormCategory.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formCategory.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

async function init() {
    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            console.warn("Usuário não autenticado! Redirecionando para a página de login...");
            window.location.href = "../../../index.html";
            return;
        }
    });

    console.info("Carregando componentes do sistema...");
    Promise.all([
        loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "category", userRole: auth.currentUser?.role }),
        loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
    ]).then(async () => {
        await renderCategoryForm(DOM, FIELDS_TABLE_CATEGORY);
    });
};

init();

async function renderCategoryForm({ formFieldsCategory }, fields) {
    console.info("Carregando cadastro de categorias...");
    await renderForm(formFieldsCategory, fields);
    console.info("Cadastro de categorias carregado!");
};