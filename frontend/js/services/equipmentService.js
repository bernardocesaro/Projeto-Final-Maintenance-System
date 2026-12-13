import {
    requestMethods,
} from "../api.js";

async function getAllEquipments() {
    const equipments = await requestMethods.getRequest('/equipment');
    return Array.isArray(equipments) ? equipments : [];
};

async function getEquipmentById(id) {
    return await requestMethods.getRequest(`/equipment/${id}`);
};

async function createEquipment(data) {
    return await requestMethods.postRequest("/equipment", data);
};

async function updateEquipment(id, data) {
    return await requestMethods.putRequest(`/equipment/${id}`, data);
};

async function deleteEquipment(id) {
    return await requestMethods.deleteRequest(`/equipment/${id}`);
};

const requestMethodsEquipment = {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment,
}

export {
    requestMethodsEquipment,
};