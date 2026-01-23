import { useState } from "react"

// function Cuerpo(props){

function Cuerpo({name, esMayorEdad}){
    const [numClicks, setNumClicks] = useState(0)

    function onClick() {
        setNumClicks(numClicks+1)
    }

    return <div>
        <div>Hola React! {name}</div>
        <p>Esto es un parrafo</p>
        {/* <div>Es mayor edad</div> */}
        {/* Usaremos expresiones */}
        <div>
            {
                // Código js incrustado dentro de jsx
                esMayorEdad ? "Es mayor edad" : "NO es mayor edad"
            }
        </div>
        <div>
            Cantidad de Clicks : {numClicks}
        </div>
        <button className="bg-gray-400 px-2 py-1 border rounded-md " type="button"
        onClick={onClick}>
        Click me!</button>
    </div>
}

// Un if no es una expresión
export default Cuerpo