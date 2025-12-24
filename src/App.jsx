import {useState,useEffect} from 'react'
import './App.css'

function App() {
  const [amount,setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('EUR');
  const [toCurrency,setToCurrency] = useState('INR');
  const [converted,setConverted] = useState('');
  const [isloading,setIsLoading] = useState(false)
  useEffect(function(){  
    async function convert() {
      if (fromCurrency === toCurrency) {
        setConverted(amount);
        return;
      }
      setIsLoading(true)
      const response = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`)
      const data = await response.json();
      setConverted(data.rates[toCurrency])
      setIsLoading(false)
    }
    convert()
  }
  ,[amount, fromCurrency,toCurrency])
  return (
    <>
      <div>
        <input 
          type='text' 
          value={amount} 
          onChange={(e)=> setAmount(Number(e.target.value))}
          disabled={isloading}
        />
        <select 
          value={fromCurrency} 
          onChange={(e)=> setFromCurrency(e.target.value) }
          disabled={isloading}
        >
            <option value='USD' >USD</option>
            <option value='EUR' >EUR</option>
            <option value='CAD' >CAD</option>
            <option value='INR' >INR</option>
        </select>

        <select 
          value={toCurrency} 
          onChange={(e)=>setToCurrency(e.target.value)}
          disabled={isloading}
        >
          <option value='USD' >USD</option>
          <option value='EUR' >EUR</option>
          <option value='CAD' >CAD</option>
          <option value='INR' >INR</option>
        </select>
        <p>{converted} {toCurrency}</p>
      </div>
    </>
  )
}

export default App
