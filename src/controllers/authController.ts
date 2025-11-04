import type {Request, Response} from "express"
import pool from "../db/db"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET

export async function register(req: Request, res: Response) {
     try{
          const { email, password } = req.body as { email?: string, password?: string}
          if (!email || !password) return res.status(400).json({ error: "email and password required"})
          
          const lower = email.toLocaleLowerCase();
          const exists = await pool.query("SELECT id FROM users where email = $1", [lower]);
          if (exists.rows.length) return res.status(409).json({ error: "user already exists"});

          const password_hash = bcrypt.hashSync(password, 10);
          const result = await pool.query("INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, created_at", [lower, password_hash]);

          const user = result.rows[0];
          return res.status(201).json({ id: user.id, email: user.email, created_at: user.created_at})
     }catch (err){
          console.error('Registration error', err);
          return res.status(500).json({ error: "Internal Server Error"})
     }
}

export async function login(req: Request, res: Response){
     try{
          const { email, password } = req.body as { email?: string, password?: string}
          if (!email || !password) return res.status(400).json({ error: "email and password is required"});

          const lower = email.toLocaleLowerCase();
          const q = await pool.query("SELECT * FROM users WHERE email = $1", [lower]);
          if (!q.rows.length) return res.status(401).json({ error: "Invalid credentials"});

          const user = q.rows[0]
          const ok = bcrypt.compareSync(password, user.password_hash);
          if (!ok) return res.status(401).json({ error: "Invalid credentials"});

          const token = jwt.sign({ userId: user.id, email: user.email}, JWT_SECRET, { expiresIn: "id"})
          return res.json({ token })
     }catch(err){
          console.error("Login error", err);
          res.status(500).json({ error: "Internal Server Error"})
     }
}

export async function me(req: Request, res: Response) {
     const user = (req as any).user;
     if (!user) return res.status(401).json({ error: "Unauthenticated"});
     return res.json({ user });
}