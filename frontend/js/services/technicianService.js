import {
    requestMethods,
} from "../api.js";

async function getAllTechnicians() {
    const technicians = await requestMethods.getRequest('/technician');
    return Array.isArray(technicians) ? technicians : [];
};

async function getTechnicianById(id) {
    return await requestMethods.getRequest(`/technician/${id}`);
};

async function createTechnician(data) {
    return await requestMethods.postRequest("/technician", data);
};

async function updateTechnician(id, data) {
    return await requestMethods.putRequest(`/technician/${id}`, data);
};

async function deleteTechnician(id) {
    return await requestMethods.deleteRequest(`/technician/${id}`);
};

const requestMethodsTechnician = {
    getAllTechnicians,
    getTechnicianById,
    createTechnician,
    updateTechnician,
    deleteTechnician,
}

export {
    requestMethodsTechnician,
};