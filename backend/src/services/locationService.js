const {
    locationModel,
} = require("../models/locationModel");

async function getAllLocations() {
    return await locationModel.getAllLocations();
};

async function getLocationById(id) {
    return await locationModel.getLocationById(id);
};

async function createLocation(data, performedById = null) {
    return await locationModel.createLocation(data, performedById);
};

async function updateLocation(id, data, performedById = null) {
    return await locationModel.updateLocation(id, data, performedById);
};

async function deleteLocation(id, performedById = null) {
    return await locationModel.deleteLocation(id, performedById);
};

const locationService = {
    getAllLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation,
};

module.exports = {
    locationService,
};