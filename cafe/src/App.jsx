import { useState } from 'react'
import './App.css'


function App() {
  const coffeeData = [
    {
      id: 1,
      nazwa: 'espresso',
      typ: 'espresso',
      opis: 'Mala kawa',
      nowosc: true,
    },
    {
      id: 2,
      nazwa: 'Americano',
      typ: 'Kawa zwykla',
      opis: 'Zwykle Amerikano',
      nowosc: false,
    },
    {
      id: 3,
      nazwa: 'Flatwhite',
      typ: 'Kawa z mlekiem',
      opis: 'Kawa z mlekiem',
      nowosc: true,
    },
    {
      id: 4,
      nazwa: 'Raf z mygdalowym mlekiem',
      typ: 'Kawa z mygdalowym mlekiem',
      opis: 'Choose it if you are g',
      nowosc: false,
    },
  ]





  return (
    <div>
    <h1>Menu</h1>
      {
        coffeeData.map((coffee) =>
          <div key={coffee.id}>
            <h2>{coffee.nazwa}</h2>
            <h3>{coffee.opis}</h3>
            </div>
        )
      }
    </div>
  )
}

export default App
