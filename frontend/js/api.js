import {
    auth,
} from "./firebase/firebase.js";

class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.name   = "ApiError";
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

async function apiRequest(endpoint, method, data) {
    await auth.authStateReady();
    const currentUser = auth.currentUser;
    if (!currentUser) {
        throw new ApiError(401, defaultMessages[401]);
    }
    const idToken = await currentUser.getIdToken();

    const headers = {
        Authorization: `Bearer ${idToken}`,
    };

    if (data !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    const options = {
        method: method,
        headers: headers,
        body: data !== undefined ? JSON.stringify(data) : undefined,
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

    const payload = await response.json();
    return payload?.data !== undefined ? payload.data : payload;
};

async function getRequest(endpoint) {
    return await apiRequest(endpoint, "GET");
};

async function postRequest(endpoint, data) {
    return await apiRequest(endpoint, "POST", data);
};

async function putRequest(endpoint, data) {
    return await apiRequest(endpoint, "PUT", data);
};

async function deleteRequest(endpoint) {
    return await apiRequest(endpoint, "DELETE");
};

const requestMethods = {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
}

export {
    ApiError,
    requestMethods,
};