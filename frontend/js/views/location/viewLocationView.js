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
    renderTable,
} from "../../components/viewRendererComponent.js";

import {
    requestMethodsUser,
} from "../../services/userService.js";

import {
    requestMethodsLocation,
} from "../../services/locationService.js";

const DOM = {
    locationTableHead: document.querySelector("#locationTableHead"),
    locationTableBody: document.querySelector("#locationTableBody"),
};

const COLUMNS_TABLE_LOCATION = [
    {
        name: "name",
        label: "Nome",
    },
    {
        name: "description",
        label: "Descrição",
    },
    {
        name: "cep",
        label: "CEP",
    },
    {
        name: "street",
        label: "Rua",
    },
    {
        name: "number",
        label: "Número",
    },
    {
        name: "complement",
        label: "Complemento",
    },
    {
        name: "neighborhood",
        label: "Bairro",
    },
    {
        name: "city",
        label: "Cidade",
    },
    {
        name: "state",
        label: "Estado",
    },
];

async function renderLocationTable({ locationTableHead, locationTableBody }, fields) {
    console.info("Carregando tabela de locais...");
    await renderTable(
        locationTableHead,
        locationTableBody,
        fields,
        {
            formUrl: "formLocation",
            reqFunctionGetAll: requestMethodsLocation.getAllLocations,
            reqFunctionDelete: requestMethodsLocation.deleteLocation,
        }
    );
    console.info("Tabela de locais carregada!");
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
                loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "location" }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderLocationTable(DOM, COLUMNS_TABLE_LOCATION);
            });
        } catch (error) {
            console.error("Erro ao carregar a consulta de locais: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
        }
    });
};

init();