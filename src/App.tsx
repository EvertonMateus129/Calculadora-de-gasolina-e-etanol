import { useState} from "react";
import type { SyntheticEvent } from 'react';
import logoImg from "./assets/logo.png";
import './App.css'

export default function App() {
  const [gasolinaInput, setGasolinaInput] = useState("")
  const [alcoolInput, setAlcoolInput] = useState("")

  function calcular(event: SyntheticEvent<HTMLFormElement>){
   event.preventDefault()

   let calc = Number(alcoolInput) / Number(gasolinaInput)

   if(calc <= 0.7){
    alert("Compensa usar Alcool")

    console.log(calc)
   }else{
    alert("Compensa usar Gasolina")

    console.log(calc)
   }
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
        <form className="form" onSubmit={calcular}>
          <label>Álcool (preço por litro):</label>
          <input
            className="input-price"
            type="number"
            placeholder="14,00"
            min="1"
            step="0.01"
            required
            value={alcoolInput}
            onChange={ (e) => setAlcoolInput(e.target.value)}
          />

          <label>Gasolina (preço por litro):</label>
          <input
            className="input-price"
            type="number"
            placeholder="29,00"
            min="1"
            step="0.01"
            required
            value={gasolinaInput}
            onChange={(e) => setGasolinaInput(e.target.value)}
          />

          <input type='submit' value="Calcular" className="button" />
        </form>
      </main>
    </div>
  );
}
