import {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
} from "../api.js";

async function getAllUsers() {
    return await getRequest('/user');
};

async function getUserById(id) {
    return await getRequest(`/user/${id}`);
};

async function createUser(data) {
    return await postRequest("/user", data);
};

async function updateUser(id, data) {
    return await putRequest(`/user/${id}`, data);
};

async function deleteUser(id) {
    return await deleteRequest(`/user/${id}`);
};

export {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
};