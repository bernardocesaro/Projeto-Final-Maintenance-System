const {
    technicianService,
} = require("../services/technicianService");

const {
    errorHandlerControllers,
} = require("../middleware/errorHandlerControllers");

async function getAllTechnicians(req, res) {
    try {
        const technicians = await technicianService.getAllTechnicians();
        console.info("Sucesso ao buscar os técnicos!");
        console.table(technicians);
        return res.status(200).json({
            message: "Sucesso ao buscar os técnicos!",
            data: technicians,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar os técnicos!");
    }
};

async function getTechnicianById(req, res) {
    try {
        const technician = await technicianService.getTechnicianById(req.params.id);
        if (!technician) {
            console.warn("Nenhum técnico encontrado: ", req.params.id);
            return res.status(404).json({
                message: "Nenhum técnico encontrado!",
            });
        }

        console.info("Sucesso ao buscar o técnico!");
        console.table(technician);
        return res.status(200).json({
            message: "Sucesso ao buscar o técnico!",
            data: technician,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar o técnico!");
    }
};

async function createTechnician(req, res) {
    try {
        const technician = await technicianService.createTechnician(req.body, req.user?.id || null);
        console.info("Sucesso ao cadastrar o técnico: ", technician);
        return res.status(201).json({
            message: "Sucesso ao cadastrar o técnico!",
            data: technician,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao cadastrar o técnico!");
    }
};

async function updateTechnician(req, res) {
    try {
        const technician = await technicianService.updateTechnician(req.params.id, req.body, req.user?.id || null);
        console.info("Sucesso ao atualizar o técnico: ", technician);
        return res.status(200).json({
            message: "Sucesso ao atualizar o técnico!",
            data: technician,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao atualizar o técnico!");
    }
};

async function deleteTechnician(req, res) {
    try {
        const technician = await technicianService.deleteTechnician(req.params.id, req.user?.id || null);
        console.info("Sucesso ao excluir o técnico: ", technician);
        return res.status(200).json({
            message: "Sucesso ao excluir o técnico!",
            data: technician,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao excluir o técnico!");
    }
};

const technicianController = {
    getAllTechnicians,
    getTechnicianById,
    createTechnician,
    updateTechnician,
    deleteTechnician,
};

module.exports = {
    technicianController,
};
