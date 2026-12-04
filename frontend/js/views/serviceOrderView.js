import {
    loadComponent,
} from "../components/components.js";

async function init() {
    await loadComponent("#footerPlaceholder", "../components/footerComponent.html");
    await loadComponent("#menuPlaceholder"  , "../components/menuComponent.html");
    await loadComponent("#searchPlaceholder", "../components/searchComponent.html");
}

init();