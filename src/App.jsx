import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isim, setIsim] = useState("")
  const [selamlama, setSelamlama] = useState("")

  return (
    <>
      <div>
        <h1>3.Hafta React</h1>
        <input 
          type="text"
          placeholder="isim"
          value={isim}
          onChange={(e) => setIsim(e.target.value)}
        />
      </div>
      
      <button 
        onClick={() => {
          setSelamlama(isim); // Sets the greeting message
          setIsim("");        // Clears the input field
        }}
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "10px",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "15px",  // Adds space above the button
        }}
      >
        Gönder
      </button>
      
      {selamlama && (
        <p style={{ color: "green", marginTop: "15px" }}>Merhaba {selamlama}</p>
      )}
    </>
  )
}

export default App