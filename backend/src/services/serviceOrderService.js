const {
    serviceOrderModel,
} = require("../models/serviceOrderModel");

const {
    equipmentModel,
} = require("../models/equipmentModel");

const {
    technicianModel,
} = require("../models/technicianModel");

const {
    errorHandlerServices,
} = require("../middleware/errorHandlerServices");

async function validateEquipment(equipmentId) {
    if (equipmentId) {
        const existingEquipment = await equipmentModel.getEquipmentById(equipmentId);
        if (!existingEquipment) {
            console.warn("Equipamento não encontrado!");
            throw errorHandlerServices("Equipamento não encontrado!", 404);
        }
        if (existingEquipment.status === "Inactive") {
            console.warn("Equipamento inativo!");
            throw errorHandlerServices("Equipamento inativo!", 400);
        }
    }
};

async function validateTechnician(technicianId) {
    if (technicianId) {
        const existingTechnician = await technicianModel.getTechnicianById(technicianId);
        if (!existingTechnician) {
            console.warn("Técnico não encontrado!");
            throw errorHandlerServices("Técnico não encontrado!", 404);
        }
        if (existingTechnician.status === "Inactive") {
            console.warn("Técnico inativo!");
            throw errorHandlerServices("Técnico inativo!", 400);
        }
    }
};

async function getAllServiceOrders() {
    return await serviceOrderModel.getAllServiceOrders();
};

async function getServiceOrderById(id) {
    return await serviceOrderModel.getServiceOrderById(id);
};

async function createServiceOrder(data, performedById = null) {
    await validateEquipment(data.equipmentId);
    await validateTechnician(data.technicianId);

    return await serviceOrderModel.createServiceOrder(data, performedById);
};

async function updateServiceOrder(id, data, performedById = null) {
    await validateEquipment(data.equipmentId);
    await validateTechnician(data.technicianId);

    return await serviceOrderModel.updateServiceOrder(id, data, performedById);
};

async function deleteServiceOrder(id, performedById = null) {
    return await serviceOrderModel.deleteServiceOrder(id, performedById);
};

const serviceOrderService = {
    getAllServiceOrders,
    getServiceOrderById,
    createServiceOrder,
    updateServiceOrder,
    deleteServiceOrder,
};

module.exports = {
    serviceOrderService,
};
