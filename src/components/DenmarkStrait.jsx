// React hookok
import { useEffect, useState } from 'react'

// axios API hívásokhoz
import axios from 'axios'

// navigáláshoz
import { useNavigate } from 'react-router-dom'

function DenmarkStrait() {

  // ide kerülnek a csata hajói
  const [hajok, setHajok] = useState([])

  // navigálás
  const navigate = useNavigate()

  // csata neve
  const csataNev = 'Denmark Strait'

  // oldal betöltésekor lekérés
  useEffect(() => {

    axios
      .get(`https://localhost:7074/api/Csata/Resztvevok/${csataNev}`)

      .then((res) => {

  // konzolba kiírjuk az API választ
  console.log("DENMARK ADAT:", res.data)

  // API válasz eltárolása
  setHajok(res.data)
})

      .catch((err) => {

        // hibát konzolra írjuk
        console.log(err)
      })

  }, [])

  // törlés függvény
  const torles = (hajoNev) => {

    // confirm ablak
    const biztos = confirm('Biztosan szeretnéd törölni?')

    // ha nem nyomott OK-t
    if (!biztos) {
      return
    }

    axios
      .delete(`https://localhost:7074/api/Kimenet/KimenetTorles/${csataNev}/${hajoNev}`)

      .then(() => {

        // sikeres törlés üzenet
        alert('Sikeres törlés!')

        // visszanavigálás főoldalra
        navigate('/')
      })

      .catch((err) => {

        // hiba konzolra
        console.log(err)
      })
  }

  return (
    <div className="container text-center">

      <h1 className="mb-4">
        Denmark Strait
      </h1>

      {/* hajók listája */}
      {hajok.map((hajo, index) => (

        <div
          key={index}
          className="card mx-auto mb-3 shadow"
          style={{ maxWidth: '400px' }}
        >

          <div className="card-body d-flex justify-content-between align-items-center">

            {/* hajó neve */}
            <span>
            {hajo}
            </span>

            <i
            className="bi bi-trash btn btn-danger"
            onClick={() => torles(hajo)}
            ></i>

          </div>
        </div>

      ))}

    </div>
  )
}

export default DenmarkStrait