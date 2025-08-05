import { ModeloEmpleados, ModeloDesempleados } from "../models/empleados.model.js";

ModeloEmpleados.create({
    name : "Pepito",
    apepat : "Lopez",
    apemat : "Martinez",
    sueldo : 23000
},
{
    name : "Luis",
    apepat : "Hernandez",
    apemat : "Lopez",
    sueldo : 25000
})

ModeloDesempleados.create({
    name : "Sergio",
    apepat : "Rodríguez",
    apemat : "Mendoza D:",
    sueldo : 3
})

export const test = ()=>{
    console.log("Está llamando al controlador desde app.js")
}
