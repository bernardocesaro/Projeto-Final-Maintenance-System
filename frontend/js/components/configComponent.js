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

    const elementUserLink = element.querySelector("#userLink");

    if (elementUserLink && data.userRole !== "admin") {
        elementUserLink.classList.add("d-none");
    }

    const pageLinkId      = pageLinks.find(link => link.page === data.page)?.id;
    const elementPageLink = element.querySelector(`#${pageLinkId}`);
    
    if (elementPageLink) {
        elementPageLink.classList.add("active");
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
    if (!element || !data) {
        console.error("Elemento ou dados não fornecidos!");
        return;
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