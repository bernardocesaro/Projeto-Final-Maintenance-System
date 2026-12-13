import {
    requestMethods,
} from "../api.js";

async function getMyUser() {
    return await requestMethods.getRequest("/user/me");
};

async function getAllUsers() {
    const users = await requestMethods.getRequest('/user');
    return Array.isArray(users) ? users : [];
};

async function getUserById(id) {
    return await requestMethods.getRequest(`/user/${id}`);
};

async function createUser(data) {
    return await requestMethods.postRequest("/user", data);
};

async function updateUser(id, data) {
    return await requestMethods.putRequest(`/user/${id}`, data);
};

async function deleteUser(id) {
    return await requestMethods.deleteRequest(`/user/${id}`);
};

const requestMethodsUser = {
    getMyUser,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
}

export {
    requestMethodsUser,
};