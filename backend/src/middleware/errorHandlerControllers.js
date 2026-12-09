function errorHandlerControllers (res, error, message) {
    console.error(`${message} -`, error);
    
    if (error.statusCode) {
        return res.status(error.statusCode).json({
            message: error.message,
        });
    }

    if (error.code === "P2002") {
        return res.status(409).json({
            message: "Existe um registro cadastrado com esses dados únicos!",
        });
    }
    if (error.code === "P2003") {
        return res.status(400).json({
            message: "Existem registros vinculados a este item!",
        });
    }
    if (error.code === "P2025") {
        return res.status(404).json({
            message: "Registro não encontrado!",
        });
    }
    if (error.name === "PrismaClientValidationError") {
        return res.status(400).json({
            message: "Dados ou parâmetros inválidos na requisição!",
        });
    }

    if (error.code === "auth/user-not-found") {
        return res.status(404).json({
            message: "Usuário não encontrado!",
        });
    }
    if (error.code === "auth/email-already-exists") {
        return res.status(409).json({
            message: "O e-mail já está em uso no sistema de autenticação!",
        });
    }
    if (error.code === "auth/invalid-email") {
        return res.status(400).json({
            message: "Formato de e-mail inválido!",
        });
    }
    if (error.code === "auth/invalid-password") {
        return res.status(400).json({
            message: "A senha deve ter pelo menos 6 caracteres!",
        });
    }

    return res.status(500).json({
        message: message,
    });
};

module.exports = {
    errorHandlerControllers,
};