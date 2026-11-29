const {
    categoryModel,
} = require("../models/categoryModel");

async function getAllCategories() {
    return await categoryModel.getAllCategories();
};

async function getCategoryById(id) {
    return await categoryModel.getCategoryById(id);
};

async function createCategory(data, performedById = null) {
    return await categoryModel.createCategory(data, performedById);
};

async function updateCategory(id, data, performedById = null) {
    return await categoryModel.updateCategory(id, data, performedById);
};

async function deleteCategory(id, performedById = null) {
    return await categoryModel.deleteCategory(id, performedById);
};

const categoryService = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
};

module.exports = {
    categoryService,
};
