import { useState} from "react";
import type { SyntheticEvent } from 'react';
import logoImg from "./assets/logo.png";
import './App.css'

interface infoProps{
  title: string;
  gasolina: string | number;
  alcool: string | number;
}

export default function App() {
  const [gasolinaInput, setGasolinaInput] = useState("")
  const [alcoolInput, setAlcoolInput] = useState("")
  const [result, setResult] = useState<infoProps | null>(null)

  function calcular(event: SyntheticEvent<HTMLFormElement>){
   event.preventDefault()

   let calc = Number(alcoolInput) / Number(gasolinaInput)

   if(calc <= 0.7){
    setResult({
      title: "Compensa usar álcool",
      gasolina: formatPrice(Number(gasolinaInput)),
      alcool: formatPrice(Number(alcoolInput)),
    });
  } else {
    setResult({
      title: "Compensa usar Gasolina",
      gasolina: formatPrice(Number(gasolinaInput)),
      alcool: formatPrice(Number(alcoolInput)),
    });
  }
}

function formatPrice(value: number) {
  let formatValue = value.toLocaleString('pt-br',
    {
      style: 'currency',
      currency: 'BRL'
    }
  )

  return formatValue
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


      {result && Object.keys(result).length > 0 && (
          <section className="result-container">
          <h2 className="result-title">{result.title}</h2>

          <span className="result-price">Álcool {result.alcool}</span>
          <span className="result-price">Gasolina {result.gasolina}</span>
        </section>
      )}
        
      </main>
    </div>
  );
}
