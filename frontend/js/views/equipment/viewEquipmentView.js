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
    requestMethodsEquipment,
} from "../../services/equipmentService.js";

const DOM = {
    equipmentTableHead: document.querySelector("#equipmentTableHead"),
    equipmentTableBody: document.querySelector("#equipmentTableBody"),
};

const COLUMNS_TABLE_EQUIPMENT = [
    {
        name: "name",
        label: "Nome",
    },
    {
        name: "patrimony",
        label: "Patrimônio",
    },
    {
        name: "categoryId",
        label: "Categoria",
    },
    {
        name: "locationId",
        label: "Local",
    },
    {
        name: "acquisitionDate",
        label: "Data de Aquisição",
    },
    {
        name: "status",
        label: "Status",
    },
    /*{
        name: "image",
        label: "Imagem",
    },*/
];

async function renderEquipmentTable({ equipmentTableHead, equipmentTableBody }, fields) {
    console.info("Carregando tabela de equipamento...");
    await renderTable(
        equipmentTableHead,
        equipmentTableBody,
        fields,
        {
            formUrl: "formEquipment",
            reqFunctionGetAll: requestMethodsEquipment.getAllEquipments,
            reqFunctionDelete: requestMethodsEquipment.deleteEquipment,
        }
    );
    console.info("Tabela de equipamentos carregada!");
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
                loadComponent("#searchPlaceholder", "../components/searchComponent.html", { page: "equipment" }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await renderEquipmentTable(DOM, COLUMNS_TABLE_EQUIPMENT);
            });
        } catch (error) {
            console.error("Erro ao carregar a consulta de equipamentos: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../../index.html";
            }
        }
    });
};

init();