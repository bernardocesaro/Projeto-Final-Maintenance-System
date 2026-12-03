async function loadComponent(elementId, filePath) {
    const element = document.querySelector(elementId);
    if (!element) return;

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
};

export {
    loadComponent,
}