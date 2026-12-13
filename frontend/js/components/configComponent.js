import {
    signOut,
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

import {
    auth,
} from "../firebase/firebase.js";

const COMPONENTS = {
    menuComponent: "menuPlaceholder",
    searchComponent: "searchPlaceholder",
    footerComponent: "footerPlaceholder",
};

function configMenuComponent(element, data) {
    console.info("Configurando o componente de menu...");
    const pageLinks = [
        {
            page: "dashboard",
            id: "dashboardLink",
        },
        {
            page: "serviceOrder",
            id: "serviceOrderLink",
        },
        {
            page: "equipment",
            id: "equipmentLink",
        },
        {
            page: "technician",
            id: "technicianLink",
        },
        {
            page: "category",
            id: "categoryLink",
        },
        {
            page: "location",
            id: "locationLink",
        },
        {
            page: "user",
            id: "userLink",
        },
    ];

    const userInfoElement = element.querySelector("#userInfo");
    if (userInfoElement && data.userName) {
        userInfoElement.textContent = `Olá, ${data.userName}`;
    }

    const pageLinkUserId  = pageLinks.find(link => link.page === "user")?.id;
    const elementUserLink = element.querySelector(`#${pageLinkUserId}`);

    if (elementUserLink && data.userRole?.toLowerCase() !== "admin") {
        elementUserLink.classList.add("d-none");
    }

    const pageLinkId      = pageLinks.find(link => link.page === data.page)?.id;
    const elementPageLink = element.querySelector(`#${pageLinkId}`);
    
    if (elementPageLink) {
        elementPageLink.classList.add("active");
    }

    const logoutButton = element.querySelector("#logoutButton");
    if (logoutButton) {
        logoutButton.addEventListener("click", async () => {
            logoutButton.disabled = true;
            console.warn("Usuário saindo do sistema! Redirecionando para a página de login...");
            try {
                await signOut(auth);
                window.location.href = "../../index.html";
            } catch (error) {
                console.error("Erro ao sair do sistema:", error);
            } finally {
                logoutButton.disabled = false;
            }
        });
    }

    console.info("Componente de menu configurado!");
};

function configSearchComponent(element, data) {
    console.info("Configurando o componente de pesquisa...");
    const pageSearchs = [
        {
            page: "serviceOrder",
            placeholder: "ordens de serviço",
        },
        {
            page: "equipment",
            placeholder: "equipamentos",
        },
        {
            page: "technician",
            placeholder: "técnicos",
        },
        {
            page: "category",
            placeholder: "categorias",
        },
        {
            page: "location",
            placeholder: "locais",
        },
        {
            page: "user",
            placeholder: "usuários",
        },
    ];

    const pageSearchPlaceholder = pageSearchs.find(link => link.page === data.page)?.placeholder;
    const searchInput           = element.querySelector("#searchInput");
    
    if (searchInput) {
        searchInput.placeholder = `Pesquisar ${pageSearchPlaceholder}`;
    }
    console.info("Componente de pesquisa configurado!");
};

function configComponent(element, data) {
    if (!element) {
        console.error("Elemento não fornecido!");
        return;
    }
    if (!data) {
        console.warn(`Dados não fornecidos! Id do Elemento: ${element.id}`);
    }

    if (element.id === COMPONENTS.menuComponent) {
        configMenuComponent(element, data);
    }

    if (element.id === COMPONENTS.searchComponent) {
        configSearchComponent(element, data);
    }
};

export {
    configComponent,
};