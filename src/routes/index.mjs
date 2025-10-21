import { Router } from "express";
import usersRouter from "./users.mjs";
import productsRouter from "./products.mjs";
import authenticateRouter from "./authenticate.mjs";

const router = Router();

router.use(authenticateRouter);
router.use(usersRouter);
router.use(productsRouter);

export default router;