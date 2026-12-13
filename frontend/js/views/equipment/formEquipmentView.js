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
    requestMethodsEquipment,
} from "../../services/equipmentService.js";

import {
    requestMethodsCategory,
} from "../../services/categoryService.js";

import {
    requestMethodsLocation,
} from "../../services/locationService.js";

const DOM = {
    formEquipment: document.querySelector("#formEquipment"),
    btnCancelFormEquipment: document.querySelector('#btnCancelFormEquipment'),
    btnSubmitFormEquipment: document.querySelector('#btnSubmitFormEquipment'),
    btnDeleteFormEquipment: document.querySelector('#btnDeleteFormEquipment'),
    feedback: document.querySelector("#feedback"),
    formFieldsEquipment: document.querySelector("#formFieldsEquipment"),
};

const FIELDS_TABLE_EQUIPMENT = [
    {
        name: "name",
        id: "inputNameFormEquipment",
        tag: "input",
        type: "text",
        required: true,
        label: "Nome",
        placeholder: "Digite o nome do equipamento",
    },
    {
        name: "patrimony",
        id: "inputPatrimonyFormEquipment",
        tag: "input",
        type: "text",
        required: true,
        label: "Patrimônio",
        placeholder: "Digite o patrimônio do equipamento",
    },
    {
        name: "categoryId",
        id: "inputCategoryIdFormEquipment",
        tag: "select",
        options: {},
        required: true,
        label: "Categoria",
        placeholder: "Digite a categoria do equipamento",
    },
    {
        name: "locationId",
        id: "inputLocationIdFormEquipment",
        tag: "select",
        options: {},
        required: true,
        label: "Local",
        placeholder: "Digite o local do equipamento",
    },
    {
        name: "acquisitionDate",
        id: "inputAcquisitionDateFormEquipment",
        tag: "input",
        type: "datetime-local",
        required: false,
        label: "Data de Aquisição",
        placeholder: "Digite a data de aquisição do equipamento",
    },
    {
        name: "status",
        id: "inputStatusFormEquipment",
        tag: "select",
        options: {
            active: "Ativo",
            preventive: "Prevenção",
            maintenance: "Manutenção",
            inactive: "Inativo",
        },
        required: true,
        label: "Status",
    },
    /*{
        name: "image",
        id: "inputImageFormEquipment",
        tag: "input",
        type: "text",
        required: false,
        label: "Imagem",
        placeholder: "Digite o link da imagem do equipamento",
    },*/
];

const urlParams   = new URLSearchParams(window.location.search);
const equipmentId = urlParams.get("id");
const isEditMode  = Boolean(equipmentId);

async function populateSelectOptions(fields) {
    const [categories, locations] = await Promise.all([
        requestMethodsCategory.getAllCategories(),
        requestMethodsLocation.getAllLocations(),
    ]);

    const categoryField = fields.find((field) => field.name === "categoryId");
    if (categoryField) {
        categoryField.options = Object.fromEntries(
            categories.map((category) => [category.id, category.name])
        );
    }

    const locationField = fields.find((field) => field.name === "locationId");
    if (locationField) {
        locationField.options = Object.fromEntries(
            locations.map((location) => [location.id, location.name])
        );
    }
};

async function renderEquipmentForm({ formFieldsEquipment }, fields) {
    console.info("Carregando cadastro de Equipamentos...");
    await populateSelectOptions(fields);
    await renderForm(formFieldsEquipment, fields);

    if (!isEditMode) {
        DOM.btnDeleteFormEquipment.classList.add("d-none");
    } else {
        const equipment = await requestMethodsEquipment.getEquipmentById(equipmentId);
        document.querySelector("#inputNameFormEquipment").value            = equipment.name ?? "";
        document.querySelector("#inputPatrimonyFormEquipment").value       = equipment.patrimony ?? "";
        document.querySelector("#inputCategoryIdFormEquipment").value      = equipment.categoryId ?? "";
        document.querySelector("#inputLocationIdFormEquipment").value      = equipment.locationId ?? "";
        document.querySelector("#inputStatusFormEquipment").value          = equipment.status ?? "";
        
        if (equipment.acquisitionDate) {
            const date = new Date(equipment.acquisitionDate);
            const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            document.querySelector("#inputAcquisitionDateFormEquipment").value = localDateTime;
        }
    }

    console.info("Cadastro de equipamentos carregado!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "equipment", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderEquipmentForm(DOM, FIELDS_TABLE_EQUIPMENT);
            });
        } catch (error) {
            console.error("Erro ao carregar o cadastro de equipamentos: ", error);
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

DOM.formEquipment.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData      = new FormData(DOM.formEquipment);
    const equipmentData = Object.fromEntries(formData.entries());

    equipmentData.categoryId = Number(equipmentData.categoryId);
    equipmentData.locationId = Number(equipmentData.locationId);

    if (equipmentData.acquisitionDate) {
        equipmentData.acquisitionDate = new Date(equipmentData.acquisitionDate).toISOString();
    } else {
        delete equipmentData.acquisitionDate;
    }

    try {
        if (!isEditMode) {
            console.log("Criando equipamento...");
            await requestMethodsEquipment.createEquipment(equipmentData);
            DOM.formEquipment.reset();
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Equipamento criado com sucesso!";
        } else if (isEditMode) {
            console.log("Atualizando equipamento...");
            await requestMethodsEquipment.updateEquipment(equipmentId, equipmentData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Equipamento atualizado com sucesso!";
        }
    } catch (error) {
        console.log("Erro ao salvar ou atualizar equipamento: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnCancelFormEquipment.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formEquipment.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.btnDeleteFormEquipment.addEventListener("click", async (event) => {
    event.preventDefault();
    if(!isEditMode) return;

    try {
        console.log("Excluindo equipamento...");
        await requestMethodsEquipment.deleteEquipment(equipmentId);
        DOM.formEquipment.reset();
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-danger");
        DOM.feedback.classList.add("alert-success");
        DOM.feedback.textContent = "Equipamento excluido com sucesso!";
    } catch (error) {
        console.log("Erro ao excluir equipamento: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});