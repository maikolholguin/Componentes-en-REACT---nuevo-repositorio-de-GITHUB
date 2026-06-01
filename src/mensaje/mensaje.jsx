/*1 crear componente 
  2 crear el estado inicial (useState)
  3 crear la funcion de cambio estado
  4aplicar los elementos de js en el html

*/

import { useState } from "react";
//1.crear componente
export const MensajeTexto = ()=>{
//2.crear estado del componente
    const [mensaje , setEstado] = useState("estado inicial");
//3.crear la funcion que modifica  el estado
    const escribirLetar=(evento)=>{
        let letras = evento.target.value;
        setEstado(letras);
    }
//4.usar los elementos de js
    return(
        <div>
            <input type="text" onInput={escribirLetar}/>
            <label>{mensaje}</label>
        </div>
    );
};