import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { test } from "./backend/controllers/empleados.controller.js";

dotenv.config();
mongoose.connect(process.env.urlBD)
.then(()=>{
    console.log("Funciona la bd")
})
.catch((error)=>{
    console.log("No funciono la bd", error)
})

const app = express();
app.use(cors());
app.listen(4000, ()=>{
    console.log("Se escucha el servidor correctamente")
})
test();