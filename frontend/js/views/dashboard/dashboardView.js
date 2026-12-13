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
    requestMethodsUser,
} from "../../services/userService.js";

import {
    requestMethodsEquipment,
} from "../../services/equipmentService.js";

const DOM = {
    activeEquipmentsTotal: document.querySelector("#activeEquipmentsTotal"),
    preventiveEquipmentsTotal: document.querySelector("#preventiveEquipmentsTotal"),
    maintenanceEquipmentsTotal: document.querySelector("#maintenanceEquipmentsTotal"),
};

async function loadDashboardData({ activeEquipmentsTotal, preventiveEquipmentsTotal, maintenanceEquipmentsTotal}) {
    const equipments = await requestMethodsEquipment.getAllEquipments();

    const activeEquipments     = equipments.filter(equipment => equipment.status === "Active").length;
    const preventiveEquipment  = equipments.filter(equipment => equipment.status === "Preventive").length;
    const maintenanceEquipment = equipments.filter(equipment => equipment.status === "Maintenance").length;

    activeEquipmentsTotal.textContent      = String(activeEquipments).padStart(2, "0");
    preventiveEquipmentsTotal.textContent  = String(preventiveEquipment).padStart(2, "0");
    maintenanceEquipmentsTotal.textContent = String(maintenanceEquipment).padStart(2, "0");
};

async function init() {
    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            console.warn("Usuário não autenticado! Redirecionando para a página de login...");
            window.location.href = "../../index.html";
            return;
        }

        try {
            const myUser = await requestMethodsUser.getMyUser();
        
            console.info("Carregando componentes do sistema...");
            Promise.all([
                loadComponent("#menuPlaceholder"  , "../components/menuComponent.html", { page: "dashboard", user: myUser }),
                loadComponent("#footerPlaceholder", "../components/footerComponent.html"),
            ]).then(async () => {
                await loadDashboardData(DOM);
            });
        } catch (error) {
            console.error("Erro ao carregar a dashboard: ", error);
            if (error.status === 401 || error.status === 403) {
                await signOut(auth);
                console.warn("Usuário não autenticado! Redirecionando para a página de login...");
                window.location.href = "../../index.html";
            }
        }
    });
};

init();