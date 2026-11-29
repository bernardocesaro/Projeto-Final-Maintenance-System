const {
    technicianModel,
} = require("../models/technicianModel");

async function getAllTechnicians() {
    return await technicianModel.getAllTechnicians();
};

async function getTechnicianById(id) {
    return await technicianModel.getTechnicianById(id);
};

async function createTechnician(data, performedById = null) {
    return await technicianModel.createTechnician(data, performedById);
};

async function updateTechnician(id, data, performedById = null) {
    return await technicianModel.updateTechnician(id, data, performedById);
};

async function deleteTechnician(id, performedById = null) {
    return await technicianModel.deleteTechnician(id, performedById);
};

const technicianService = {
    getAllTechnicians,
    getTechnicianById,
    createTechnician,
    updateTechnician,
    deleteTechnician,
};

module.exports = {
    technicianService,
};