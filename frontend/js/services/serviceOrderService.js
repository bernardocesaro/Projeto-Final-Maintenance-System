import {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
} from "../api.js";

async function getAllServiceOrders() {
    return await getRequest('/service-order');
};

async function getServiceOrderById(id) {
    return await getRequest(`/service-order/${id}`);
};

async function createServiceOrder(data) {
    return await postRequest("/service-order", data);
};

async function updateServiceOrder(id, data) {
    return await putRequest(`/service-order/${id}`, data);
};

async function deleteServiceOrder(id) {
    return await deleteRequest(`/service-order/${id}`);
};

export {
    getAllServiceOrders,
    getServiceOrderById,
    createServiceOrder,
    updateServiceOrder,
    deleteServiceOrder,
};