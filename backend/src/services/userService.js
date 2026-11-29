const {
    userModel,
} = require("../models/userModel");

const firebaseAdminAuth = require("../config/firebaseAdmin");

const {
    errorHandlerServices,
} = require("../middleware/errorHandlerServices");

async function getMyUser(id) {
    if (!id) {
        console.warn("Id do usuário não fornecido!");
        throw errorHandlerServices("Id do usuário não fornecido!", 400);
    }
    return await userModel.getMyUser(id);
};

async function getAllUsers() {
    return await userModel.getAllUsers();
};

async function getUserById(id) {
    return await userModel.getUserById(id);
};

async function createUser(data, firebaseUid, performedById = null) {
    if (!data.name || !data.email || !data.password || !data.role) {
        console.warn("Nome, e-mail, senha e perfil são obrigatórios!");
        throw errorHandlerServices("Nome, e-mail, senha e perfil são obrigatórios!", 400);
    }

    let firebaseUser = null;
    try {
        firebaseUser = await firebaseAdminAuth.createUser({
            email: data.email,
            password: data.password,
            displayName: data.name,
        });

        return await userModel.createUser(data, firebaseUid.uid, performedById);
    } catch (error) {
        if (firebaseUser) {
            await firebaseAdminAuth.deleteUser(firebaseUser.uid).catch((rollbackErr) => {
                console.error("Erro ao reverter usuário no Firebase:", rollbackErr);
            });
        }

        console.error("Erro ao cadastrar o usuário no firebase ou no sistema!");
        throw error;
    }
};

async function updateUser(id, data, performedById = null) {
    const existingUser = await userModel.getUserById(id);
    if (!existingUser) {
        console.warn("Usuário não encontrado!");
        throw errorHandlerServices("Usuário não encontrado!", 404);
    }

    const firebaseUserUpdate = {};
    if (data.name     && data.name   !== existingUser.name    ) { firebaseUserUpdate.displayName = data.name                };
    if (data.email    && data.email  !== existingUser.email   ) { firebaseUserUpdate.email       = data.email               };
    if (data.password                                         ) { firebaseUserUpdate.password    = data.password            };
    if (data.status   && data.status !== existingUser.status  ) { firebaseUserUpdate.disabled    = data.status !== "Active" };

    if (Object.keys(firebaseUserUpdate).length > 0) {
        await firebaseAdminAuth.updateUser(existingUser.firebaseUid, firebaseUserUpdate)
    }

    return await userModel.updateUser(id, data, performedById);
};

async function deleteUser(id, performedById = null) {
    const existingUser = await userModel.getUserById(id);
    if (!existingUser) {
        console.warn("Usuário não encontrado!");
        throw errorHandlerServices("Usuário não encontrado!", 404);
    }

    await firebaseAdminAuth.updateUser(existingUser.firebaseUid, { disabled: true });
    
    return await userModel.deleteUser(id, performedById);
};

const userService = {
    getMyUser,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
};

module.exports = {
    userService,
};