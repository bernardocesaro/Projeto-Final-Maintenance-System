const {
    locationService,
} = require("../services/locationService");

const {
    errorHandlerControllers,
} = require("../middleware/errorHandlerControllers");

async function getAllLocations(req, res) {
    try {
        const locations = await locationService.getAllLocations();
        console.info("Sucesso ao buscar os locais!");
        console.table(locations);
        return res.status(200).json({
            message: "Sucesso ao buscar os locais!",
            data: locations,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar os locais!");
    }
};

async function getLocationById(req, res) {
    try {
        const location = await locationService.getLocationById(req.params.id);
        if (!location) {
            console.warn("Nenhum local encontrado: ", req.params.id);
            return res.status(404).json({
                message: "Nenhum local encontrado!",
            });
        }

        console.info("Sucesso ao buscar o local!");
        console.table(location);
        return res.status(200).json({
            message: "Sucesso ao buscar o local!",
            data: location,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar o local!");
    }
};

async function createLocation(req, res) {
    try {
        const location = await locationService.createLocation(req.body, req.user?.id || null);
        console.info("Sucesso ao cadastrar o local: ", location);
        return res.status(201).json({
            message: "Sucesso ao cadastrar o local!",
            data: location,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao cadastrar o local!");
    }
};

async function updateLocation(req, res) {
    try {
        const location = await locationService.updateLocation(req.params.id, req.body, req.user?.id || null);
        console.info("Sucesso ao atualizar o local: ", location);
        return res.status(200).json({
            message: "Sucesso ao atualizar o local!",
            data: location,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao atualizar o local!");
    }
};

async function deleteLocation(req, res) {
    try {
        const location = await locationService.deleteLocation(req.params.id, req.user?.id || null);
        console.info("Sucesso ao excluir o local: ", location);
        return res.status(200).json({
            message: "Sucesso ao excluir o local!",
            data: location,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao excluir o local!");
    }
};

const locationController = {
    getAllLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation,
};

module.exports = {
    locationController,
};