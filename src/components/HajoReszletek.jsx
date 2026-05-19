// useEffect = oldal betöltésekor lekérdezés
// useState = lekért hajó adatainak tárolása
import { useEffect, useState } from 'react'

// useParams = URL paraméter kiolvasása
// Link = visszanavigálás főoldalra
import { useParams, Link } from 'react-router-dom'

// axios = API hívás
import axios from 'axios'

function HajoReszletek() {

  // az URL-ből kiolvassuk a hajó nevét
  // pl. /hajo/Arizona esetén nev = "Arizona"
  const { nev } = useParams()

  // ebben tároljuk az egy darab hajót
  const [hajo, setHajo] = useState(null)

  // amikor az oldal betöltődik, lekérjük a hajó adatait
  useEffect(() => {

    axios
      .get(`https://localhost:7074/api/Hajo/ByName/${nev}`)
      .then((res) => {
        setHajo(res.data)
      })
      .catch((err) => {
        console.log(err)
      })

  }, [nev])

  // amíg nincs adat, ezt mutatjuk
  if (hajo === null) {
    return (
      <div className="container text-center">
        Betöltés...
      </div>
    )
  }

  return (
    <div className="container text-center">

      <h1 className="mb-4">
        {hajo.nev}
      </h1>

      <div className="card mx-auto shadow" style={{ maxWidth: '400px' }}>
        <div className="card-body">

          <p>Osztály: {hajo.osztaly}</p>
          <p>Felavatva: {hajo.felavatva}</p>
          <p>Ágyúk száma: {hajo.agyukSzama}</p>
          <p>Kaliber: {hajo.kaliber}</p>
          <p>Vízkiszorítás: {hajo.vizkiszoritas}</p>

        </div>
      </div>

      <Link to="/" className="btn btn-primary mt-3">
        Vissza a csatahajókhoz
      </Link>

    </div>
  )
}

export default HajoReszletek