import { Schema, model } from "mongoose";

const EsquemaEmpleados = new Schema({
    name : String,
    apepat : String,
    apemat : String,
    sueldo : Number
})

export const ModeloEmpleados = new model("Tabla de empleados", EsquemaEmpleados)
export const ModeloDesempleados = new model("Tabla despedidos", EsquemaEmpleados)