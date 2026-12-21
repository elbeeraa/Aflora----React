import BarraSuperior from "../componentes/BarraSuperior"
import BotonesInferiores from "../componentes/BotonesInferiores"
import MenuLateral from '../componentes/MenuLateral'
import Parcelas from '../componentes/Parcelas'

function Jardin() {
    return (
        <>
        <BarraSuperior></BarraSuperior>
        <BotonesInferiores></BotonesInferiores>
        <MenuLateral></MenuLateral>
        <Parcelas></Parcelas>
        </>
    )
}

export default Jardin