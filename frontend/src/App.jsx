import { Routes, Route } from 'react-router'
import Jardin from './paginas/Jardin'
import LogIn from './paginas/LogIn'
import Registro from './paginas/Registro'

function App() {
  return (
    <div className="app">
      {/*Ponemos aqui todas las rutas con su Elemento página y luego en los href ponemos la ruta correspondiente*/}
      <Routes>
        <Route path="/" element={<LogIn />} />
        <Route path="/jardin" element={<Jardin />} />
        <Route path="/registro" element={<Registro />} />
      </Routes>
    </div>
  )
}

export default App
