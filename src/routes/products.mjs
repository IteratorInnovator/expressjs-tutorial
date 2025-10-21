import { Router } from "express";

const router = Router();

router.get("/api/products", (request, response) => {
    console.log(request.cookies); // unsigned cookie
    console.log(request.headers.cookie); // raw cookie
    console.log(request.signedCookies.hello); // signed cookie

    if (
        request.signedCookies.hello &&
        request.signedCookies.hello === "world"
    ) {
        return response.send([
            { id: 123, name: "chicken", price: 12.99 },
            { id: 124, name: "brocolli", price: 4.49 },
        ]);
    }

    return response
        .status(403)
        .send({ msg: "Sorry. You need a correct cookie" });
});



export default router;
