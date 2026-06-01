/*1 crear componente 
  2 crear el estado inicial (useState)
  3 crear la funcion de cambio estado
  4aplicar los elementos de js en el html

*/

import { useState } from "react"

export const Saludo = ()=>{
    const[mensajeSaludo,setSaludo] = useState(".....");

    let hacerSaludo =()=>{
        let mensajeSaludo = "hola cliente";
        setSaludo(mensajeSaludo);

    }
    return(
        <div>
            <button onClick={hacerSaludo}>Hacer saludo</button>
            <label>{mensajeSaludo}</label>
        </div>
    )
}