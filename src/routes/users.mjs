import { Router } from "express";
import {
    query,
    validationResult,
    body,
    matchedData,
    checkSchema,
} from "express-validator";
import { createUserValidationSchema } from "../utils/validationSchemas.mjs";
import { resolveIndexByUserId } from "../utils/middleware.mjs";
import { mockUsers } from "../utils/constants.mjs";
import { User } from "../mongoose/schemas/user.mjs";
import { hashPassword } from "../utils/helpers.mjs";
import { createUserHandler, getUserByIdHandler } from "../handlers/users.mjs";

const router = Router();

// GET request + query params + Validator
router.get(
    "/api/users",
    query("filter")
        .isString()
        .notEmpty()
        .withMessage("Must not be empty")
        .isLength({ min: 3, max: 10 })
        .withMessage("Must be at least 3-10 characters"),
    (request, response) => {
        console.log(request.session.id);
        request.sessionStore.get(request.session.id, (err, sessionData) => {
            if (err) {
                console.log(err);
                throw err;
            }
            console.log(sessionData);
        });
        // Extract validation result from request object
        const result = validationResult(request);
        console.log(result);
        const {
            query: { filter, value },
        } = request;

        if (filter && value) {
            return response.send(
                mockUsers.filter((user) => {
                    return user[filter].includes(value);
                })
            );
        }

        return response.send(mockUsers);
    }
);

// GET request + route params
router.get("/api/users/:id", resolveIndexByUserId, getUserByIdHandler);

// POST request example 1
router.post(
    "/api/users",
    checkSchema(createUserValidationSchema),
    createUserHandler
);

// PUT request: Updates entire object
// PATCH request: Updates part of an object
// PUT request example 1
router.put("/api/users/:id", resolveIndexByUserId, (request, response) => {
    const { body, findUserIndex } = request;
    mockUsers[findUserIndex] = { id: mockUsers[findUserIndex].id, ...body };
    return response.sendStatus(200);
});

// PATCH request example 1
router.patch("/api/users/:id", resolveIndexByUserId, (request, response) => {
    const { body, findUserIndex } = request;

    // copy existing object, and then override values using request body
    mockUsers[findUserIndex] = { ...mockUsers[findUserIndex], ...body };
    return response.sendStatus(200);
});

// DELETE request
router.delete("/api/users/:id", resolveIndexByUserId, (request, response) => {
    const { body, findUserIndex } = request;
    mockUsers.splice(findUserIndex, 1);
    return response.sendStatus(200);
});

export default router;
