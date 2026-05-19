// Route-okhoz kellenek
import { Route, Routes, Link } from 'react-router-dom'

// komponensek
import Csatahajok from './components/Csatahajok'
import HajoReszletek from './components/HajoReszletek'
import DenmarkStrait from './components/DenmarkStrait'

function App() {
  return (
    <>
      {/* Bootstrap navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">

          {/* főoldalra visz */}
          <Link className="navbar-brand" to="/">
            Csatahajók
          </Link>

          <div className="navbar-nav">

            {/* csatahajók oldal */}
            <Link className="nav-link" to="/">
              Csatahajók
            </Link>

            {/* Denmark Strait oldal */}
            <Link className="nav-link" to="/denmark">
              A Denmark Strait csata
            </Link>

          </div>
        </div>
      </nav>

      {/* itt dől el, melyik komponens jelenik meg */}
      <Routes>
        <Route path="/" element={<Csatahajok />} />
        <Route path="/hajo/:nev" element={<HajoReszletek />} />
        <Route path="/denmark" element={<DenmarkStrait />} />
      </Routes>
    </>
  )
}

export default App