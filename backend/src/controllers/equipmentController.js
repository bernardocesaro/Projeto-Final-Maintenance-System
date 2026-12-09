const {
    equipmentService,
} = require("../services/equipmentService");

const {
    errorHandlerControllers,
} = require("../middleware/errorHandlerControllers");

async function getAllEquipments(req, res) {
    try {
        const equipments = await equipmentService.getAllEquipments();
        console.info("Sucesso ao buscar os equipamentos!");
        console.table(equipments);
        return res.status(200).json({
            message: "Sucesso ao buscar os equipamentos!",
            data: equipments,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar os equipamentos!");
    }
};

async function getEquipmentById(req, res) {
    try {
        const equipment = await equipmentService.getEquipmentById(req.params.id);
        if (!equipment) {
            console.warn("Nenhum equipamento encontrado: ", req.params.id);
            return res.status(404).json({
                message: "Nenhum equipamento encontrado!",
            });
        }

        console.info("Sucesso ao buscar o equipamento!");
        console.table(equipment);
        return res.status(200).json({
            message: "Sucesso ao buscar o equipamento!",
            data: equipment,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar o equipamento!");
    }
};

async function createEquipment(req, res) {
    try {
        const equipment = await equipmentService.createEquipment(req.body, req.user?.id || null);
        console.info("Sucesso ao cadastrar o equipamento: ", equipment);
        return res.status(201).json({
            message: "Sucesso ao cadastrar o equipamento!",
            data: equipment,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao cadastrar o equipamento!");
    }
};

async function updateEquipment(req, res) {
    try {
        const equipment = await equipmentService.updateEquipment(req.params.id, req.body, req.user?.id || null);
        console.info("Sucesso ao atualizar o equipamento: ", equipment);
        return res.status(200).json({
            message: "Sucesso ao atualizar o equipamento!",
            data: equipment,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao atualizar o equipamento!");
    }
};

async function deleteEquipment(req, res) {
    try {
        const equipment = await equipmentService.deleteEquipment(req.params.id, req.user?.id || null);
        console.info("Sucesso ao excluir o equipamento: ", equipment);
        return res.status(200).json({
            message: "Sucesso ao excluir o equipamento!",
            data: equipment,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao excluir o equipamento!");
    }
}

const equipmentController = {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment,
};

module.exports = {
    equipmentController,
};
