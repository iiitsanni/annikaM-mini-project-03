import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(1)

    const sauce = [
        {label: "Tomato Sauce", value: "tomatoSauce"},
        {label: "Alfredo Sauce", value: "alfredo"},
        {label: "Marinara", value: "marinara"}
    ];
    const meat = [
        {label: "Ground Beef", value: "beef"},
        {label: "Chicken", value: "chicken"},
        {label: "Pork", value: "pork"}
    ];
    const pasta = [
        {label: "Spaghetti", value: "spaghetti"},
        {label: "Penne", value: "penne"},
        {label: "Macaroni", value: "macaroni"}
    ];

    const [selectedsauce, setSauce] = useState('')
    const [selectedmeat, setMeat] = useState('')
    const [selectedpasta, setPasta] = useState('')


  return (
      <>
          <div className='dropdown'>
              <select value={selectedsauce} onChange={(e) => setSauce(e.target.value)}>
                  <option value="">-- Select a Sauce --</option>
                  {sauce.map((s, i) => (
                      <option key={i} value={s.label}>
                          {s.label}
                      </option>
                  ))}
              </select>

              <select value={selectedmeat} onChange={(e) => setMeat(e.target.value)}>
                  <option value="">-- Select Meat --</option>
                  {meat.map((m, i) => (
                      <option key={i} value={m.label}>
                          {m.label}
                      </option>
                  ))}
              </select>

              <select value={selectedpasta} onChange={(e) => setPasta(e.target.value)}>
                  <option value="">-- Select a Pasta --</option>
                  {pasta.map((p, i) => (
                      <option key={i} value={p.label}>
                          {p.label}
                      </option>
                  ))}
              </select>

          </div>

          <h1>Your Groceries</h1>

          <div className="list">

              <ul>


                  {selectedsauce && (
                      <li className="grocery-row">
                          {selectedsauce}
                          <AddGroceries/>
                          <button className='remove' onClick={() => setSauce('')}>Remove</button>
                      </li>
                  )}


                  {selectedmeat && (
                      <li className="grocery-row">
                          {selectedmeat}
                          <AddGroceries/>
                          <button className='remove' onClick={() => setMeat('')}>Remove</button>
                      </li>
                  )}


                  {selectedpasta && (
                      <li className="grocery-row">
                          {selectedpasta}
                          <AddGroceries />
                          <button className='remove' onClick={() => setPasta('')}>Remove</button>
                      </li>
                  )}

              </ul>
          </div>


      </>
  )
}

export default App
