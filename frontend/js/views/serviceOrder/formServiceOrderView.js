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
    requestMethodsServiceOrder,
} from "../../services/serviceOrderService.js";

import {
    requestMethodsEquipment,
} from "../../services/equipmentService.js";

import {
    requestMethodsTechnician,
} from "../../services/technicianService.js";

const DOM = {
    formServiceOrder: document.querySelector("#formServiceOrder"),
    btnCancelFormServiceOrder: document.querySelector('#btnCancelFormServiceOrder'),
    btnSubmitFormServiceOrder: document.querySelector('#btnSubmitFormServiceOrder'),
    btnDeleteFormServiceOrder: document.querySelector('#btnDeleteFormServiceOrder'),
    feedback: document.querySelector("#feedback"),
    formFieldsServiceOrder: document.querySelector("#formFieldsServiceOrder"),
};

const FIELDS_TABLE_SERVICEORDER = [
    {
        name: "equipmentId",
        id: "inputEquipmentIdFormServiceOrder",
        tag: "select",
        options: {},
        required: true,
        label: "Equipamento",
        placeholder: "Digite o equipamento da ordem de serviço",
    },
    {
        name: "technicianId",
        id: "inputTechnicianIdFormServiceOrder",
        tag: "select",
        options: {},
        required: true,
        label: "Técnico",
        placeholder: "Digite o técnico da ordem de serviço",
    },
    {
        name: "description",
        id: "inputDescriptionFormServiceOrder",
        tag: "textarea",
        row: "3",
        required: true,
        label: "Descrição",
        placeholder: "Digite a descrição da ordem de serviço",
    },
    {
        name: "priority",
        id: "inputPriorityFormServiceOrder",
        tag: "select",
        options: {
            low: "Baixa",
            medium: "Média",
            high: "Alta",
            critic: "Crítica",
        },
        required: true,
        label: "Prioridade",
    },
    {
        name: "date",
        id: "inputDateFormServiceOrder",
        tag: "input",
        type: "datetime-local",
        required: true,
        label: "Data",
        placeholder: "Digite a data da ordem de serviço",
    },
    {
        name: "status",
        id: "inputStatusFormServiceOrder",
        tag: "select",
        options: {
            opened: "Aberta",
            in_progress: "Em progresso",
            waiting: "Aguardando",
            finished: "Finalizada",
            canceled: "Cancelada",
        },
        required: true,
        label: "Status",
    },
];

const urlParams = new URLSearchParams(window.location.search);
const serviceOrderId = urlParams.get("id");
const isEditMode = Boolean(serviceOrderId);

async function populateSelectOptions(fields) {
    const [equipments, technicians] = await Promise.all([
        requestMethodsEquipment.getAllEquipments(),
        requestMethodsTechnician.getAllTechnicians(),
    ]);

    const equipmentField = fields.find((field) => field.name === "equipmentId");
    if (equipmentField) {
        equipmentField.options = Object.fromEntries(
            equipments.map((equipment) => [equipment.id, equipment.name])
        );
    }

    const technicianField = fields.find((field) => field.name === "technicianId");
    if (technicianField) {
        technicianField.options = Object.fromEntries(
            technicians.map((technician) => [technician.id, technician.name])
        );
    }
};

async function renderServiceOrderForm({ formFieldsServiceOrder }, fields) {
    console.info("Carregando cadastro de ordens de serviço...");
    await populateSelectOptions(fields);
    await renderForm(formFieldsServiceOrder, fields);

    if (!isEditMode) {
        DOM.btnDeleteFormServiceOrder.classList.add("d-none");
    } else {
        const serviceOrder = await requestMethodsServiceOrder.getServiceOrderById(serviceOrderId);
        document.querySelector("#inputEquipmentIdFormServiceOrder").value  = serviceOrder.equipmentId ?? "";
        document.querySelector("#inputTechnicianIdFormServiceOrder").value = serviceOrder.technicianId ?? "";
        document.querySelector("#inputDescriptionFormServiceOrder").value  = serviceOrder.description ?? "";
        document.querySelector("#inputPriorityFormServiceOrder").value     = serviceOrder.priority ?? "";
    
        if (serviceOrder.date) {
            const date = new Date(serviceOrder.date);
            const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            document.querySelector("#inputDateFormServiceOrder").value = localDateTime;
        }

        document.querySelector("#inputStatusFormServiceOrder").value = serviceOrder.status ?? "";
    }

    console.info("Cadastro de ordens de serviço carregado!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "serviceOrder", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderServiceOrderForm(DOM, FIELDS_TABLE_SERVICEORDER);
            });
        } catch (error) {
            console.error("Erro ao carregar o cadastro de ordens de serviço: ", error);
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

DOM.formServiceOrder.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData     = new FormData(DOM.formServiceOrder);
    const serviceOrderData = Object.fromEntries(formData.entries());

    serviceOrderData.equipmentId  = Number(serviceOrderData.equipmentId);
    serviceOrderData.technicianId = Number(serviceOrderData.technicianId);

    if (serviceOrderData.date) {
        serviceOrderData.date = new Date(serviceOrderData.date).toISOString();
    }

    try {
        if (!isEditMode) {
            console.log("Criando ordem de serviço...");
            await requestMethodsServiceOrder.createServiceOrder(serviceOrderData);
            DOM.formServiceOrder.reset();
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Ordem de serviço criada com sucesso!";
        } else if (isEditMode) {
            console.log("Atualizando ordem de serviço...");
            await requestMethodsServiceOrder.updateServiceOrder(serviceOrderId, serviceOrderData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Ordem de serviço atualizada com sucesso!";
        }
    } catch (error) {
        console.log("Erro ao salvar ou atualizar ordem de serviço: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnCancelFormServiceOrder.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formServiceOrder.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.btnDeleteFormServiceOrder.addEventListener("click", async (event) => {
    event.preventDefault();
    if(!isEditMode) return;

    try {
        console.log("Excluindo ordem de serviço...");
        await requestMethodsServiceOrder.deleteServiceOrder(serviceOrderId);
        DOM.formServiceOrder.reset();
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-danger");
        DOM.feedback.classList.add("alert-success");
        DOM.feedback.textContent = "Ordem de serviço excluida com sucesso!";
    } catch (error) {
        console.log("Erro ao excluir ordem de serviço: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});