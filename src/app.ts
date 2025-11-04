import express  from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/authRoutes.ts";

dotenv.config();

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);

export default app;