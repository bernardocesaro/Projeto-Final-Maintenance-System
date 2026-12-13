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
    requestMethodsLocation,
} from "../../services/locationService.js";

const DOM = {
    formLocation: document.querySelector("#formLocation"),
    btnSearchCepFormLocation: document.querySelector("#btnSearchCepFormLocation"),
    btnCancelFormLocation: document.querySelector('#btnCancelFormLocation'),
    btnSubmitFormLocation: document.querySelector('#btnSubmitFormLocation'),
    btnDeleteFormLocation: document.querySelector('#btnDeleteFormLocation'),
    feedback: document.querySelector("#feedback"),
    formFieldsLocation: document.querySelector("#formFieldsLocation"),
};

const FIELDS_TABLE_LOCATION = [
    {
        name: "name",
        id: "inputNameFormLocation",
        tag: "input",
        type: "text",
        required: true,
        label: "Nome",
        placeholder: "Digite o nome do local",
    },
    {
        name: "description",
        id: "inputDescriptionFormLocation",
        tag: "textarea",
        row: "3",
        required: false,
        label: "Descrição",
        placeholder: "Digite a descrição do local",
    },
    {
        name: "cep",
        id: "inputCepFormLocation",
        tag: "input",
        type: "text",
        required: false,
        label: "CEP",
        placeholder: "Digite o cep do local",
    },
    {
        name: "street",
        id: "inputStreetFormLocation",
        tag: "input",
        type: "text",
        required: false,
        label: "Rua",
        placeholder: "Digite a rua do local",
    },
    {
        name: "number",
        id: "inputNumberFormLocation",
        tag: "input",
        type: "text",
        required: false,
        label: "Número",
        placeholder: "Digite o número do local",
    },
    {
        name: "complement",
        id: "inputComplementFormLocation",
        tag: "textarea",
        row: "3",
        required: false,
        label: "Complemento",
        placeholder: "Digite o complemento do local",
    },
    {
        name: "neighborhood",
        id: "inputNeighborhoodFormLocation",
        tag: "input",
        type: "text",
        required: false,
        label: "Bairro",
        placeholder: "Digite o bairro do local",
    },
    {
        name: "city",
        id: "inputCityFormLocation",
        tag: "input",
        type: "text",
        required: false,
        label: "Cidade",
        placeholder: "Digite a cidade do local",
    },
    {
        name: "state",
        id: "inputStateFormLocation",
        tag: "input",
        type: "text",
        required: false,
        label: "Estado",
        placeholder: "Digite o estado do local",
    },
];

const urlParams  = new URLSearchParams(window.location.search);
const locationId = urlParams.get("id");
const isEditMode = Boolean(locationId);

async function renderLocationForm({ formFieldsLocation }, fields) {
    console.info("Carregando cadastro de locais...");
    await renderForm(formFieldsLocation, fields);

    if (!isEditMode) {
        DOM.btnDeleteFormLocation.classList.add("d-none");
    } else {
        const location = await requestMethodsLocation.getLocationById(locationId);
        document.querySelector("#inputNameFormLocation").value         = location.name ?? "";
        document.querySelector("#inputDescriptionFormLocation").value  = location.description ?? "";
        document.querySelector("#inputCepFormLocation").value          = location.cep ?? "";
        document.querySelector("#inputStreetFormLocation").value       = location.street ?? "";
        document.querySelector("#inputNumberFormLocation").value       = location.number ?? "";
        document.querySelector("#inputComplementFormLocation").value   = location.complement ?? "";
        document.querySelector("#inputNeighborhoodFormLocation").value = location.neighborhood ?? "";
        document.querySelector("#inputCityFormLocation").value         = location.city ?? "";
        document.querySelector("#inputStateFormLocation").value        = location.state ?? "";
    }

    console.info("Cadastro de locais carregado!");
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
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html"  , { page: "location", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderLocationForm(DOM, FIELDS_TABLE_LOCATION);
            });
        } catch (error) {
            console.error("Erro ao carregar o cadastro de locais: ", error);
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

DOM.formLocation.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const formData     = new FormData(DOM.formLocation);
    const locationData = Object.fromEntries(formData.entries());

    try {
        if (!isEditMode) {
            console.log("Criando local...");
            await requestMethodsLocation.createLocation(locationData);
            DOM.formLocation.reset();
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Local criado com sucesso!";
        } else if (isEditMode) {
            console.log("Atualizando local...");
            await requestMethodsLocation.updateLocation(locationId, locationData);
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-danger");
            DOM.feedback.classList.add("alert-success");
            DOM.feedback.textContent = "Local atualizado com sucesso!";
        }
    } catch (error) {
        console.log("Erro ao salvar ou atualizar local: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});

DOM.btnSearchCepFormLocation.addEventListener("click", async (event) => {
    event.preventDefault();

    const inputCep = document.querySelector("#inputCepFormLocation");
    const rawCep   = inputCep.value.replace(/\D/g, "");

    if (rawCep.length !== 8) {
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = "Informe um CEP válido com 8 dígitos!";
        inputCep.focus();
        return;
    }

    DOM.feedback.classList.add("d-none");
    DOM.btnSearchCepFormLocation.disabled = true;

    console.log("Buscando informações do CEP...");
    try {
        const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
        if (!response.ok) {
            throw new Error("Não foi possível consultar o serviço ViaCEP!");
        }

        const data = await response.json();

        if (data.erro) {
            DOM.feedback.classList.remove("d-none");
            DOM.feedback.classList.remove("alert-success");
            DOM.feedback.classList.add("alert-danger");
            DOM.feedback.textContent = "CEP não encontrado na base do ViaCEP!";
            return;
        }

        inputCep.value = `${rawCep.slice(0, 5)}-${rawCep.slice(5)}`;
        document.querySelector("#inputStreetFormLocation").value       = data.logradouro ?? "";
        document.querySelector("#inputNeighborhoodFormLocation").value = data.bairro ?? "";
        document.querySelector("#inputCityFormLocation").value         = data.localidade ?? "";
        document.querySelector("#inputStateFormLocation").value        = data.uf ?? "";

        if (data.complemento) {
            document.querySelector("#inputComplementFormLocation").value = data.complemento;
        }

        document.querySelector("#inputNumberFormLocation").focus();
    } catch (error) {
        console.error("Erro ao consultar ViaCEP: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro ao buscar CEP: ${error.message}`;
    } finally {
        DOM.btnSearchCepFormLocation.disabled = false;
    }
});

DOM.btnCancelFormLocation.addEventListener("click", (event) => {
    event.preventDefault();
    DOM.formLocation.reset();
    DOM.feedback.classList.add("d-none");
    DOM.feedback.textContent = "";
});

DOM.btnDeleteFormLocation.addEventListener("click", async (event) => {
    event.preventDefault();
    if(!isEditMode) return;

    try {
        console.log("Excluindo local...");
        await requestMethodsLocation.deleteLocation(locationId);
        DOM.formLocation.reset();
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-danger");
        DOM.feedback.classList.add("alert-success");
        DOM.feedback.textContent = "Local excluido com sucesso!";
    } catch (error) {
        console.log("Erro ao excluir local: ", error);
        DOM.feedback.classList.remove("d-none");
        DOM.feedback.classList.remove("alert-success");
        DOM.feedback.classList.add("alert-danger");
        DOM.feedback.textContent = `Erro: ${error.message}`;
    }
});