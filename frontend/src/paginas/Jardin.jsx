import BarraSuperior from "../componentes/BarraSuperior"
import BotonesInferiores from "../componentes/BotonesInferiores"
import MenuLateral from '../componentes/MenuLateral'
import Parcelas from '../componentes/Parcelas'
import Tienda from "./Tienda"
import Inventario from "./Inventario"
import Perfil from "./Perfil"

import { useState } from "react"

function Jardin() {
    const [ventanaAbierta, cambiarVentanaAbierta] = useState(null);

    let contenidoVentana = null;
    let menuLateral = null;

    if(ventanaAbierta === null){
        menuLateral = <MenuLateral onAbrirVentana={cambiarVentanaAbierta}></MenuLateral>
    }

    if (ventanaAbierta === 'tienda') {
        contenidoVentana = <Tienda onVolver={() => cambiarVentanaAbierta(null)}></Tienda>;
    }
    else if (ventanaAbierta === 'inventario') {
        contenidoVentana = <Inventario onVolver={() => cambiarVentanaAbierta(null)}></Inventario>;
    }
    else if (ventanaAbierta === 'perfil') {
        contenidoVentana = <Perfil onVolver={() => cambiarVentanaAbierta(null)}></Perfil>;
    }

    return (
        <>
        <BarraSuperior></BarraSuperior>
        <BotonesInferiores></BotonesInferiores>
        {menuLateral}
        <Parcelas></Parcelas>

        {contenidoVentana}
        </>
    )
}

export default Jardin