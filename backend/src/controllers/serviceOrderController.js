const {
    serviceOrderService,
} = require("../services/serviceOrderService");

const {
    errorHandlerControllers,
} = require("../middleware/errorHandlerControllers");

async function getAllServiceOrders(req, res) {
    try {
        const serviceOrders = await serviceOrderService.getAllServiceOrders();
        console.info("Sucesso ao buscar as ordens de serviço!");
        console.table(serviceOrders);
        return res.status(200).json({
            message: "Sucesso ao buscar as ordens de serviço!",
            data: serviceOrders,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar as ordens de serviço!");
    }
};

async function getServiceOrderById(req, res) {
    try {
        const serviceOrder = await serviceOrderService.getServiceOrderById(req.params.id);
        if (!serviceOrder) {
            console.warn("Nenhuma ordem de serviço encontrada: ", req.params.id);
            return res.status(404).json({
                message: "Nenhuma ordem de serviço encontrada!",
            });
        }

        console.info("Sucesso ao buscar a ordem de serviço!");
        console.table(serviceOrder);
        return res.status(200).json({
            message: "Sucesso ao buscar a ordem de serviço!",
            data: serviceOrder,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao buscar a ordem de serviço!");
    }
};

async function createServiceOrder(req, res) {
    try {
        const serviceOrder = await serviceOrderService.createServiceOrder(req.body, req.user?.id || null);
        console.info("Sucesso ao cadastrar a ordem de serviço: ", serviceOrder);
        return res.status(201).json({
            message: "Sucesso ao cadastrar a ordem de serviço!",
            data: serviceOrder,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao cadastrar a ordem de serviço!");
    }
};

async function updateServiceOrder(req, res) {
    try {
        const serviceOrder = await serviceOrderService.updateServiceOrder(req.params.id, req.body, req.user?.id || null);
        console.info("Sucesso ao atualizar a ordem de serviço: ", serviceOrder);
        return res.status(200).json({
            message: "Sucesso ao atualizar a ordem de serviço!",
            data: serviceOrder,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao atualizar a ordem de serviço!");
    }
};

async function deleteServiceOrder(req, res) {
    try {
        const serviceOrder = await serviceOrderService.deleteServiceOrder(req.params.id, req.user?.id || null);
        console.info("Sucesso ao excluir a ordem de serviço: ", serviceOrder);
        return res.status(200).json({
            message: "Sucesso ao excluir a ordem de serviço!",
            data: serviceOrder,
        });
    } catch (error) {
        return errorHandlerControllers(res, error, "Erro ao excluir a ordem de serviço!");
    }
};

const serviceOrderController = {
    getAllServiceOrders,
    getServiceOrderById,
    createServiceOrder,
    updateServiceOrder,
    deleteServiceOrder,
};

module.exports = {
    serviceOrderController,
};
