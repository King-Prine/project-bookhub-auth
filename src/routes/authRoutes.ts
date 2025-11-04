import { Router } from "express";
import { register, login, me } from "../controllers/authController";
import jwtMiddleware from "../middleware/jwt";

const router = Router();

router.post('/register', register);
router.post('login', login);
router.get('/me', jwtMiddleware, me);

export default router;