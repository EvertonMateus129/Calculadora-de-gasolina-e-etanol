import { useState } from "react";
import logoImg from "./assets/logo.png";
import './App.css'

export default function App() {
  const [gasolinaInput, setAlcoolInput] = useState(1)
  const [alcoolInput, setGasolinaInput] = useState(1)

  function calcular(){
    alert("teste")
  }

  return (
    <div>
      <h1>Calculadora de Gasolina x Álcool</h1>

      <main className="container">
        <img
          src={logoImg}
          alt="Logo da calculadora de gasolina ou álcool"
          className="logo-image"
        />

        <h2 className="option-container">Qual a melhor opção?</h2>
        <form className="form">
          <label>Álcool (preço por litro):</label>
          <input
            className="input-price"
            type="number"
            placeholder="14,00"
            min="1"
            step="0.01"
            required
          />

          <label>Gasolina (preço por litro):</label>
          <input
            className="input-price"
            type="number"
            placeholder="29,00"
            min="1"
            step="0.01"
            required
          />

          <input type='submit' value="calcular" className="button" />
        </form>
      </main>
    </div>
  );
}
