import { Router } from "express";
import passport from "passport";

const router = Router();

router.post(
    "/api/auth",
    passport.authenticate("local"),
    (request, response) => {
        response.sendStatus(200);
    }
);

router.get("/api/auth/status", (request, response) => {
    console.log(request.user);
    console.log(request.sessionID);
    return request.user
        ? response.send(request.user)
        : response.sendStatus(401);
});

router.post("/api/auth/logout", (request, response) => {
    if (!request.user) return response.send(401);
    request.logout((err) => {
        if (err) return response.sendStatus(401);
        response.send(200);
    });
});

router.get("/api/auth/discord", passport.authenticate("discord"));
router.get(
    "/api/auth/discord/redirect",
    passport.authenticate("discord"),
    (request, response) => {
        console.log(request.session);
        console.log(request.user);
        response.sendStatus(200);
    }
);

export default router;
