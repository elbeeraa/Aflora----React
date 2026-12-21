import Jardin from './paginas/Jardin'
import BarraSuperior from './paginas/BarraSuperior'
import Parcelas from './paginas/Parcelas'
import MenuLateral from './paginas/MenuLateral'
import Tienda from './paginas/Tienda'
import Inventario from './paginas/Inventario'
import Perfil from './paginas/Perfil'
import BotonesInferiores from './paginas/BotonesInferiores'

function App() {
  return (
    <>
    <BarraSuperior></BarraSuperior>
    <Jardin></Jardin>
    <Parcelas></Parcelas>
    <MenuLateral></MenuLateral>
    <Tienda></Tienda>
    <Inventario></Inventario>
    <Perfil></Perfil>
    <BotonesInferiores></BotonesInferiores>
    </>
  )
}

export default App
