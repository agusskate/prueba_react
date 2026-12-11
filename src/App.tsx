import './App.css'
import Alumno from './components/Alumno'
import Productos from './pages/Productos'
import PSOE from './pages/psoe'
import PP from './pages/pp'
import Frente from './pages/frente'
import VOX from './pages/vox'
import Ej02 from './pages/Ej02'
import Ej03 from './pages/Ej03'
import Ej04 from './pages/Ej04'
import Ej05 from './pages/Ej05'
import Ej06 from './pages/Ej06'
import Ej07 from './pages/Ej07'
import Ej08 from './pages/Ej08'
import Ej09 from './pages/Ej09'
import Ej10 from './pages/Ej10'
import Ej11 from './pages/Ej11'
import Ej12 from './pages/Ej12'
import { Link, Route, Routes, useLocation } from 'react-router'
import DetectorInactividad from './pages/DetectorInactividad'
import DetectorInternet from './pages/DetectorConexionInt'

function App() {
  const currentPage = useLocation().pathname.split('/')[1]

  return (
    <>
    <nav className={currentPage}>
      <ul>
        {/* <li><Link to="/ej02">Ej. 02</Link></li>
        <li><Link to="/ej03">Ej. 03</Link></li>
        <li><Link to="/ej04">Ej. 04</Link></li>
        <li><Link to="/ej05">Ej. 05</Link></li>
        <li><Link to="/ej06">Ej. 06</Link></li>
        <li><Link to="/ej07">Ej. 07</Link></li>
        <li><Link to="/ej08">Ej. 08</Link></li>
        <li><Link to="/ej09">Ej. 09</Link></li>
        <li><Link to="/ej10">Ej. 10</Link></li>
        <li><Link to="/ej11">Ej. 11</Link></li>
        <li><Link to="/ej12">Ej. 12</Link></li> */}
        <li><Link to="/pp">PP</Link></li>
        <li><Link to="/psoe">PSOE</Link></li>
        <li><Link to="/frente">Frente Amplio</Link></li>
        <li><Link to="/vox">VOX</Link></li>
        <li><Link to="/inactividad">Inactividad</Link></li>
        <li><Link to="/internet">Internet</Link></li>
      </ul>
    </nav>

    <main className="App">
      {/* <h1 className="text-blue-400!">Blog Agustín</h1> */}
    </main>

    <Routes>
      <Route path="/pro" element={<Productos />} />
      <Route path="/pro" element={<Productos />} />
      <Route path="/alumnos" element={<Alumno nombre="Juan" edad={20} />} />
      <Route path="/psoe" element={<PSOE />} />
      <Route path="/pp" element={<PP />} />
      <Route path="/frente" element={<Frente />} />
      <Route path="/vox" element={<VOX />} />
      <Route path="/ej02" element={<Ej02 />} />
      <Route path="/ej03" element={<Ej03 />} />
      <Route path="/ej04" element={<Ej04 />} />
      <Route path="/ej05" element={<Ej05 />} />
      <Route path="/ej06" element={<Ej06 />} />
      <Route path="/ej07" element={<Ej07 />} />
      <Route path="/ej08" element={<Ej08 />} />
      <Route path="/ej09" element={<Ej09 />} />
      <Route path="/ej10" element={<Ej10 />} />
      <Route path="/ej11" element={<Ej11 />} />
      <Route path="/ej12" element={<Ej12 />} />
      <Route path="/inactividad" element={<DetectorInactividad />} />
      <Route path="/internet" element={<DetectorInternet />} />
    </Routes>
    </>
  )
}

export default App
