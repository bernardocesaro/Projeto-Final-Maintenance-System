import {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
} from "../api.js";

async function getAllCategories() {
    return await getRequest('/category');
};

async function getCategoryById(id) {
    return await getRequest(`/category/${id}`);
};

async function createCategory(data) {
    return await postRequest("/category", data);
};

async function updateCategory(id, data) {
    return await putRequest(`/category/${id}`, data);
};

async function deleteCategory(id) {
    return await deleteRequest(`/category/${id}`);
};

export {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
};