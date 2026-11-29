import './App.css'
import Alumno from './components/Alumno'
import Productos from './pages/Productos'
import PSOE from './pages/psoe'
import PP from './pages/pp'
import Frente from './pages/frente'
import VOX from './pages/vox'
import { Link, Route, Routes, useLocation } from 'react-router'

function App() {
  const currentPage = useLocation().pathname.split('/')[1]

  return (
    <>
    <nav className={currentPage}>
      <ul>
        <li><Link to="/pp">PP</Link></li>
        <li><Link to="/psoe">PSOE</Link></li>
        <li><Link to="/frente">Frente Amplio</Link></li>
        <li><Link to="/vox">VOX</Link></li>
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
    </Routes>
    </>
  )
}

export default App
