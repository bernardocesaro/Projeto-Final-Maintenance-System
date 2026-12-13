import {
    requestMethods,
} from "../api.js";

async function getAllLocations() {
    const locations = await requestMethods.getRequest('/location');
    return Array.isArray(locations) ? locations : [];
};

async function getLocationById(id) {
    return await requestMethods.getRequest(`/location/${id}`);
};

async function createLocation(data) {
    return await requestMethods.postRequest("/location", data);
};

async function updateLocation(id, data) {
    return await requestMethods.putRequest(`/location/${id}`, data);
};

async function deleteLocation(id) {
    return await requestMethods.deleteRequest(`/location/${id}`);
};

const requestMethodsLocation = {
    getAllLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation,
}

export {
    requestMethodsLocation,
};
