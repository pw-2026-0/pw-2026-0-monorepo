import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Titulo from './Titulo'
import Cuerpo from './Cuerpo'

import './main.css'

// zona js
const nombre = "Jeff" // aqui no hay problema, pero en la zona jsx no lo puedo hacer


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Titulo />
    {/* zona jsx */}
    {/* <Cuerpo name="Jeff"/> */}
    <Cuerpo name={nombre} esMayorEdad={true}/>
    {/* Lo puedo controlar, sigue el concepto de un html, pero este puede crear sus propios componentes con sus propios atributos, te da un gran poder*/}
  </StrictMode>,
)
