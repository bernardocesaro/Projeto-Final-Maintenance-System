import {
    auth,
} from "./firebase/firebase.js";

class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
};

const defaultMessages = {
    400: "Dados inválidos. Verifique as informações e tente novamente.",
    401: "Sessão inválida ou expirada. Faça login novamente.",
    403: "Você não tem permissão para realizar esta ação.",
    404: "Recurso não encontrado.",
    409: "Já existe um registro com estes dados.",
    500: "Erro interno do servidor. Tente novamente mais tarde.",
};

const API_BASE_URL = "https://projeto-final-maintenance-system.onrender.com";

async function createRequest(endpoint, method, data) {
    await auth.authStateReady();
    const currentUser = auth.currentUser;
    if (!currentUser) {
        throw new ApiError(401, defaultMessages[401]);
    }
    const idToken = await currentUser.getIdToken();

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${idToken}`,
        },
        body: data ? JSON.stringify(data) : undefined,
    };

    let response;
    try {
        response = await fetch(`${API_BASE_URL}/api${endpoint}`, options);
    } catch (error) {
        throw new ApiError(0, "Não foi possível conectar ao servidor. Verifique se o backend está em execução.");
    }

    if (!response.ok) {
        let serverMessage;
        try {
            const errorBody = await response.json();
            serverMessage = errorBody.message;
        } catch {
            serverMessage = undefined;
        }

        throw new ApiError(
            response.status,
            serverMessage || defaultMessages[response.status] || defaultMessages[500],
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
};

async function getRequest(endpoint) {
    return await createRequest(endpoint, "GET");
};

async function postRequest(endpoint, data) {
    return await createRequest(endpoint, "POST", data);
};

async function putRequest(endpoint, data) {
    return await createRequest(endpoint, "PUT", data);
};

async function deleteRequest(endpoint) {
    return await createRequest(endpoint, "DELETE");
};

export {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
};