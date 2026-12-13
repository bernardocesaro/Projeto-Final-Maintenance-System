import {
    requestMethods,
} from "../api.js";

async function getAllCategories() {
    const categories = await requestMethods.getRequest('/category');
    return Array.isArray(categories) ? categories : [];
};

async function getCategoryById(id) {
    return await requestMethods.getRequest(`/category/${id}`);
};

async function createCategory(data) {
    return await requestMethods.postRequest("/category", data);
};

async function updateCategory(id, data) {
    return await requestMethods.putRequest(`/category/${id}`, data);
};

async function deleteCategory(id) {
    return await requestMethods.deleteRequest(`/category/${id}`);
};

const requestMethodsCategory = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
}

export {
    requestMethodsCategory,
};