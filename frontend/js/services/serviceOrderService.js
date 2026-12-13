import {
    requestMethods,
} from "../api.js";

async function getAllServiceOrders() {
    const serviceOrders = await requestMethods.getRequest('/service-order');
    return Array.isArray(serviceOrders) ? serviceOrders : [];
};

async function getServiceOrderById(id) {
    return await requestMethods.getRequest(`/service-order/${id}`);
};

async function createServiceOrder(data) {
    return await requestMethods.postRequest("/service-order", data);
};

async function updateServiceOrder(id, data) {
    return await requestMethods.putRequest(`/service-order/${id}`, data);
};

async function deleteServiceOrder(id) {
    return await requestMethods.deleteRequest(`/service-order/${id}`);
};

const requestMethodsServiceOrder = {
    getAllServiceOrders,
    getServiceOrderById,
    createServiceOrder,
    updateServiceOrder,
    deleteServiceOrder,
}

export {
    requestMethodsServiceOrder,
};
