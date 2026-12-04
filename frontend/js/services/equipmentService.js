import {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
} from "../api.js";

async function getAllEquipments() {
    return await getRequest('/equipment');
};

async function getEquipmentById(id) {
    return await getRequest(`/equipment/${id}`);
};

async function createEquipment(data) {
    return await postRequest("/equipment", data);
};

async function updateEquipment(id, data) {
    return await putRequest(`/equipment/${id}`, data);
};

async function deleteEquipment(id) {
    return await deleteRequest(`/equipment/${id}`);
};

export {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment,
};