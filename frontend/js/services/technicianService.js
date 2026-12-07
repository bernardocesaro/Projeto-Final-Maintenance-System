import {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
} from "../api.js";

async function getAllTechnicians() {
    return await getRequest('/technician');
};

async function getTechnicianById(id) {
    return await getRequest(`/technician/${id}`);
};

async function createTechnician(data) {
    return await postRequest("/technician", data);
};

async function updateTechnician(id, data) {
    return await putRequest(`/technician/${id}`, data);
};

async function deleteTechnician(id) {
    return await deleteRequest(`/technician/${id}`);
};

export {
    getAllTechnicians,
    getTechnicianById,
    createTechnician,
    updateTechnician,
    deleteTechnician,
};