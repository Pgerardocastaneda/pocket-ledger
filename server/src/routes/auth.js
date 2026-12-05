import express from "express"
import bcrypt from "bcrypt";
import { pool } from "../db.js";

const router = express.Router();


router.post("/signup", async(req, res) =>{
    
    const {email, password} = req.body;
    if(!email || !password){
        return res.status(400).json({error: "Email and password are required"});
    }

    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query("INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email", [email, hash]);

    const user = result.rows[0];

    res.status(201).json(user);
})



export default router;