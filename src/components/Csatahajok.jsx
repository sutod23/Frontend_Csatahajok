// React hook
import { useEffect, useState } from 'react'

// axios = API hívásokhoz
import axios from 'axios'

// Link = navigálás másik oldalra
import { Link } from 'react-router-dom'

function Csatahajok() {

  // ide mentjük az API-ból kapott hajókat
  const [hajok, setHajok] = useState([])

  // useEffect
  // automatikusan lefut amikor az oldal betöltődik
  useEffect(() => {

    // API lekérés
    axios
      .get('https://localhost:7074/api/Hajo/All')

      // sikeres válasz
      .then((res) => {

        // API adatainak eltárolása state-be
        setHajok(res.data)
      })

      // hiba esetén
      .catch((err) => {

        console.log(err)
      })

  }, [])

  return (
    <div className="container">

      {/* oldal cím */}
      <h1 className="text-center mb-4">
        Csatahajók
      </h1>

      {/* bootstrap grid */}
      <div className="row">

        {/* végigmegyünk az összes hajón */}
        {hajok.map((hajo, index) => (

          // 3 oszlop egy sorban
          <div className="col-md-4 mb-4" key={index}>

            {/* kattintható kártya */}
            <Link
              to={`/hajo/${hajo.nev}`}
              style={{ textDecoration: 'none' }}
            >

              <div className="card p-4 text-center shadow">

                {/* CSAK a hajó neve */}
                <h4 className="text-dark">
                  {hajo.nev}
                </h4>

              </div>
            </Link>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Csatahajok