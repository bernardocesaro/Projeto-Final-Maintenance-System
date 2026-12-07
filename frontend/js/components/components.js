import {
    configComponent,
} from "./configComponent.js";

async function loadComponent(elementId, filePath, data) {
    const element = document.querySelector(elementId);
    if (!element) {
        console.error("Elemento não encontrado!");
        return;
    }

    try {
        const res = await fetch(filePath);
        if (!res.ok) {
            console.error("Erro ao carregar o arquivo: ", filePath);
            throw new Error(`Erro ao carregar o arquivo: ${filePath}`);
        }

        element.innerHTML = await res.text();
        console.info("Sucesso ao carregar o componente: ", filePath);
    } catch (error) {
        console.error("Erro ao carregar o componente: ", error);
    }

    configComponent(element, data);
};

export {
    loadComponent,
};