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
    renderForm,
} from "../../components/formRendererComponent.js";

import {
    requestMethodsUser,
} from "../../services/userService.js";

import {
    requestMethodsCategory,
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

const urlParams  = new URLSearchParams(window.location.search);
const categoryId = urlParams.get("id");
const isEditMode = Boolean(categoryId);

async function renderCategoryForm({ formFieldsCategory }, fields) {
    console.info("Carregando cadastro de categorias...");
    await renderForm(formFieldsCategory, fields);

    if (!isEditMode) {
        DOM.btnDeleteFormCategory.classList.add("d-none");
    } else {
        const category = await requestMethodsCategory.getCategoryById(categoryId);
        document.querySelector("#inputNameFormCategory").value        = category.name ?? "";
        document.querySelector("#inputDescriptionFormCategory").value = category.description ?? "";
    }

    console.info("Cadastro de categorias carregado!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "category", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderCategoryForm(DOM, FIELDS_TABLE_CATEGORY);
            });
        } catch (error) {
            console.error("Erro ao carregar o cadastro de categorias: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-success");
            DOM.feedback.classList.add("alert-danger");
            DOM.feedback.textContent = `Erro: ${error.message}`;
        }
    });
};

init();

DOM.formCategory.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData     = new FormData(DOM.formCategory);
    const categoryData = Object.fromEntries(formData.entries());

    try {
        if (!isEditMode) {
            console.log("Criando categoria...");
            await requestMethodsCategory.createCategory(categoryData);
            DOM.formCategory.reset();
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Categoria criada com sucesso!";
        } else if (isEditMode) {
            console.log("Atualizando categoria...");
            await requestMethodsCategory.updateCategory(categoryId, categoryData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Categoria atualizada com sucesso!";
        }
    } catch (error) {
        console.log("Erro ao salvar ou atualizar categoria: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnCancelFormCategory.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formCategory.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.btnDeleteFormCategory.addEventListener("click", async (event) => {
    event.preventDefault();
    if(!isEditMode) return;

    try {
        console.log("Excluindo categoria...");
        await requestMethodsCategory.deleteCategory(categoryId);
        DOM.formCategory.reset();
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-danger");
        DOM.feedback.classList.add("alert-success");
        DOM.feedback.textContent = "Categoria excluida com sucesso!";
    } catch (error) {
        console.log("Erro ao excluir categoria: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});