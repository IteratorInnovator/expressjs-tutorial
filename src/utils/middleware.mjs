import { mockUsers } from "./constants.mjs";

// Middleware example 1
export const loggingMiddleware = (request, response, next) => {
    console.log(`${request.method} - ${request.url}`);
    next();
};

// Middleware example 2
export const resolveIndexByUserId = (request, response, next) => {
    const {
        params: { id },
    } = request;

    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {
        return response.sendStatus(400);
    }

    const findUserIndex = mockUsers.findIndex((user) => {
        return user.id === parsedId;
    });

    if (findUserIndex === -1) {
        return response.sendStatus(404);
    }

    request.findUserIndex = findUserIndex;
    next();
};
