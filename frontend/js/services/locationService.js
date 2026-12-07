import {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
} from "../api.js";

async function getAllLocations() {
    return await getRequest('/location');
};

async function getLocationById(id) {
    return await getRequest(`/location/${id}`);
};

async function createLocation(data) {
    return await postRequest("/location", data);
};

async function updateLocation(id, data) {
    return await putRequest(`/location/${id}`, data);
};

async function deleteLocation(id) {
    return await deleteRequest(`/location/${id}`);
};

export {
    getAllLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation,
};