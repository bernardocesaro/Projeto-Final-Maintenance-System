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
    requestMethodsTechnician,
} from "../../services/technicianService.js";

const DOM = {
    formTechnician: document.querySelector("#formTechnician"),
    btnCancelFormTechnician: document.querySelector('#btnCancelFormTechnician'),
    btnSubmitFormTechnician: document.querySelector('#btnSubmitFormTechnician'),
    btnDeleteFormTechnician: document.querySelector('#btnDeleteFormTechnician'),
    feedback: document.querySelector("#feedback"),
    formFieldsTechnician: document.querySelector("#formFieldsTechnician"),
};

const FIELDS_TABLE_TECHNICIAN = [
    {
        name: "name",
        id: "inputNameFormTechnician",
        tag: "input",
        type: "text",
        required: true,
        label: "Nome",
        placeholder: "Digite o nome do técnico",
    },
    {
        name: "cellphone",
        id: "inputCellphoneFormTechnician",
        tag: "input",
        type: "text",
        required: true,
        label: "Telefone",
        placeholder: "Digite o telefone do técnico",
    },
    {
        name: "email",
        id: "inputEmailFormTechnician",
        tag: "input",
        type: "email",
        required: true,
        label: "Email",
        placeholder: "Digite o email do técnico",
    },
    {
        name: "specialty",
        id: "inputSpecialtyFormTechnician",
        tag: "select",
        options: {
            electrical: "Elétrica",
            mechanical: "Mecânica",
            hydraulic: "Hidráulica",
            other: "Outros",
        },
        required: true,
        label: "Especialidade",
    },
    {
        name: "status",
        id: "inputStatusFormTechnician",
        tag: "select",
        options: {
            active: "Ativo",
            in_service: "Em serviço",
            inactive: "Inativo",
        },
        required: true,
        label: "Status",
    },
];

const urlParams = new URLSearchParams(window.location.search);
const technicianId = urlParams.get("id");
const isEditMode = Boolean(technicianId);

async function renderTechnicianForm({ formFieldsTechnician }, fields) {
    console.info("Carregando cadastro de técnicos...");
    await renderForm(formFieldsTechnician, fields);

    if (!isEditMode) {
        DOM.btnDeleteFormTechnician.classList.add("d-none");
    } else {
        const technician = await requestMethodsTechnician.getTechnicianById(technicianId);
        document.querySelector("#inputNameFormTechnician").value      = technician.name ?? "";
        document.querySelector("#inputCellphoneFormTechnician").value = technician.cellphone ?? "";
        document.querySelector("#inputEmailFormTechnician").value     = technician.email ?? "";
        document.querySelector("#inputSpecialtyFormTechnician").value = technician.specialty ?? "";
        document.querySelector("#inputStatusFormTechnician").value    = technician.status ?? "";
    }

    console.info("Cadastro de técnicos carregado!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "technician", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderTechnicianForm(DOM, FIELDS_TABLE_TECHNICIAN);
            });
        } catch (error) {
            console.error("Erro ao carregar o cadastro de técnicos: ", error);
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

DOM.formTechnician.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData     = new FormData(DOM.formTechnician);
    const technicianData = Object.fromEntries(formData.entries());

    try {
        if (!isEditMode) {
            console.log("Criando técnico...");
            await requestMethodsTechnician.createTechnician(technicianData);
            DOM.formTechnician.reset();
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Técnico criado com sucesso!";
        } else if (isEditMode) {
            console.log("Atualizando técnico...");
            await requestMethodsTechnician.updateTechnician(technicianId, technicianData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Técnico atualizado com sucesso!";
        }
    } catch (error) {
        console.log("Erro ao salvar ou atualizar técnico: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnCancelFormTechnician.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formTechnician.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.btnDeleteFormTechnician.addEventListener("click", async (event) => {
    event.preventDefault();
    if(!isEditMode) return;

    try {
        console.log("Excluindo técnico...");
        await requestMethodsTechnician.deleteTechnician(technicianId);
        DOM.formTechnician.reset();
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-danger");
        DOM.feedback.classList.add("alert-success");
        DOM.feedback.textContent = "Técnico excluido com sucesso!";
    } catch (error) {
        console.log("Erro ao excluir técnico: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});