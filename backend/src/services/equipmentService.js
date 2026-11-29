const {
    equipmentModel,
} = require("../models/equipmentModel");

async function getAllEquipments() {
    return await equipmentModel.getAllEquipments();
};

async function getEquipmentById(id) {
    return await equipmentModel.getEquipmentById(id);
};

async function createEquipment(data, performedById = null) {
    return await equipmentModel.createEquipment(data, performedById);
};

async function updateEquipment(id, data, performedById = null) {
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
