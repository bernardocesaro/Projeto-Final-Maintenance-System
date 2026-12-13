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

const DOM = {
    formUser: document.querySelector("#formUser"),
    btnCancelFormUser: document.querySelector('#btnCancelFormUser'),
    btnSubmitFormUser: document.querySelector('#btnSubmitFormUser'),
    btnDeleteFormUser: document.querySelector('#btnDeleteFormUser'),
    feedback: document.querySelector("#feedback"),
    formFieldsUser: document.querySelector("#formFieldsUser"),
};

const FIELDS_TABLE_USER = [
    {
        name: "name",
        id: "inputNameFormUser",
        tag: "input",
        type: "text",
        required: true,
        label: "Nome",
        placeholder: "Digite o nome do usuário",
    },
    {
        name: "email",
        id: "inputEmailFormUser",
        tag: "input",
        type: "email",
        required: true,
        label: "Email",
        placeholder: "Digite o email do usuário",
    },
    {
        name: "role",
        id: "inputRoleFormUser",
        tag: "select",
        options: {
            Admin: "Administrador",
            Operator: "Operador",
        },
        required: true,
        label: "Tipo",
    },
    {
        name: "status",
        id: "inputStatusFormUser",
        tag: "select",
        options: {
            Active: "Ativo",
            Inactive: "Inativo",
            Blocked: "Bloqueado",
        },
        required: true,
        label: "Status",
    },
    {
        name: "lastAccess",
        id: "inputLastAccessFormUser",
        tag: "input",
        type: "datetime-local",
        required: true,
        label: "Último acesso",
        placeholder: "Digite o último acesso do usuário",
    },
];

const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get("id");
const isEditMode = Boolean(userId);

async function renderUserForm({ formFieldsUser }, fields) {
    console.info("Carregando cadastro de usuários...");
    await renderForm(formFieldsUser, fields);

    if (!isEditMode) {
        DOM.btnDeleteFormUser.classList.add("d-none");
    } else {
        const user = await requestMethodsUser.getUserById(userId);
        document.querySelector("#inputNameFormUser").value       = user.name ?? "";
        document.querySelector("#inputEmailFormUser").value      = user.email ?? "";
        document.querySelector("#inputRoleFormUser").value       = user.role ?? "";
        document.querySelector("#inputStatusFormUser").value     = user.status ?? "";
        
        if (user.lastAccess) {
            const date = new Date(user.lastAccess);
            const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            document.querySelector("#inputLastAccessFormUser").value = localDateTime;
        }
    }

    console.info("Cadastro de usuários carregado!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "user", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderUserForm(DOM, FIELDS_TABLE_USER);
            });
        } catch (error) {
            console.error("Erro ao carregar o cadastro de usuários: ", error);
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

DOM.formUser.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData     = new FormData(DOM.formUser);
    const userData = Object.fromEntries(formData.entries());

    if (userData.lastAccess) {
        userData.lastAccess = new Date(userData.lastAccess).toISOString();
    }

    try {
        if (!isEditMode) {
            console.log("Criando usuário...");
            await requestMethodsUser.createUser(userData);
            DOM.formUser.reset();
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Usuário criado com sucesso!";
        } else if (isEditMode) {
            console.log("Atualizando usuário...");
            await requestMethodsUser.updateUser(userId, userData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Usuário atualizado com sucesso!";
        }
    } catch (error) {
        console.log("Erro ao salvar ou atualizar usuário: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnCancelFormUser.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formUser.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.btnDeleteFormUser.addEventListener("click", async (event) => {
    event.preventDefault();
    if(!isEditMode) return;

    try {
        console.log("Excluindo usuário...");
        await requestMethodsUser.deleteUser(userId);
        DOM.formUser.reset();
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-danger");
        DOM.feedback.classList.add("alert-success");
        DOM.feedback.textContent = "Usuário excluido com sucesso!";
    } catch (error) {
        console.log("Erro ao excluir usuário: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});