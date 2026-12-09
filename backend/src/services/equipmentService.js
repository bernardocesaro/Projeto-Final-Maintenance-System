const {
    equipmentModel,
} = require("../models/equipmentModel");

const {
    categoryModel,
} = require("../models/categoryModel");

const {
    locationModel,
} = require("../models/locationModel");

const {
    errorHandlerServices,
} = require("../middleware/errorHandlerServices");

async function validateCategory(categoryId) {
    if (categoryId) {
        const existingCategory = await categoryModel.getCategoryById(categoryId);
        if (!existingCategory) {
            console.warn("Categoria não encontrada!");
            throw errorHandlerServices("Categoria não encontrada!", 404);
        }
    }
};

async function validateLocation(locationId) {
    if (locationId) {
        const existingLocation = await locationModel.getLocationById(locationId);
        if (!existingLocation) {
            console.warn("Local não encontrado!");
            throw errorHandlerServices("Local não encontrado!", 404);
        }
    }
};

async function getAllEquipments() {
    return await equipmentModel.getAllEquipments();
};

async function getEquipmentById(id) {
    return await equipmentModel.getEquipmentById(id);
};

async function createEquipment(data, performedById = null) {
    await validateCategory(data.categoryId);
    await validateLocation(data.locationId);

    return await equipmentModel.createEquipment(data, performedById);
};

async function updateEquipment(id, data, performedById = null) {
    await validateCategory(data.categoryId);
    await validateLocation(data.locationId);

    return await equipmentModel.updateEquipment(id, data, performedById);
};

async function deleteEquipment(id, performedById = null) {
    return await equipmentModel.deleteEquipment(id, performedById);
};

const equipmentService = {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment,
};

module.exports = {
    equipmentService,
};
