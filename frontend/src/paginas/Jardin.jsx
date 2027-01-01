import BarraSuperior from "../componentes/BarraSuperior"
import BotonesInferiores from "../componentes/BotonesInferiores"
import MenuLateral from '../componentes/MenuLateral'
import Parcelas from '../componentes/Parcelas'
import Tienda from "./Tienda"
import Inventario from "./Inventario"
import Perfil from "./Perfil"
import Ajustes from "./Ajustes"

import { useState } from "react"

function Jardin() {
    //Guarda el valor de ventanaAbierta y con cambiarVentanaAbierta se irá cambiando el valor.
    //En un principio será null porque no habrá ninguna ventana abierta.
    const [ventanaAbierta, cambiarVentanaAbierta] = useState(null);

    //Declaramos las dos variables a null
    let contenidoVentana = null;
    let menuLateral = null;

    //Hacemos validaciones y dependiendo del valor de ventanaAbierta, se mostrará en la pantalla.
    if(ventanaAbierta === null){
        menuLateral = <MenuLateral setVentanaAbierta={cambiarVentanaAbierta}></MenuLateral>
    }

    if (ventanaAbierta === 'tienda') {
        contenidoVentana = <Tienda volver={() => cambiarVentanaAbierta(null)}></Tienda>;
    }
    else if (ventanaAbierta === 'inventario') {
        contenidoVentana = <Inventario volver={() => cambiarVentanaAbierta(null)}></Inventario>;
    }
    else if (ventanaAbierta === 'perfil') {
        contenidoVentana = <Perfil volver={() => cambiarVentanaAbierta(null)}></Perfil>;
    }
    else if (ventanaAbierta === 'ajustes') {
        contenidoVentana = <Ajustes volver={() => cambiarVentanaAbierta(null)}></Ajustes>;
    }

    return (
        <>
        <BarraSuperior></BarraSuperior>
        {/*<BotonesInferiores></BotonesInferiores>*/}
        {/*Si el valor es nulo no da error, simplemente no se muestra */}
        {menuLateral}
        <Parcelas></Parcelas>

        {contenidoVentana}
        </>
    )
}

export default Jardin