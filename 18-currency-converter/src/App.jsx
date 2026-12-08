import React, { useState } from 'react'
import useCurrency from './hooks/useCurrency.js'

const App = () => {

  const [fromCurrency, setFromCurrency] = useState('usd')
  const [toCurrency, setToCurrency] = useState('inr')

  const rates = useCurrency(fromCurrency)
  // console.log(rates)

  const currencyOptions = Object.keys(rates)

  const [amount, setAmount] = useState(1)

  const rate = rates[toCurrency]
  const result = amount*rate


  return (
    <main className='min-h-screen flex items-center justify-around bg-amber-50 p-6'>
      <div className='w-full max-w-md rounded-lg border border-gray-400 bg-white p-3'>
        <h1 className='text-3xl font-bold font-gray-900'>Currency <span className='text-orange-400'>converter</span></h1>

        <label className='mt-6 block font-semibold text-gray-800'>
          Amount
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} min={0} className='w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-500'/>
        </label>
        <div>
          <label>
            from
            <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} className='w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-500'>
              {currencyOptions.map(opt => (
                <option key={opt} value={opt}>{opt.toUpperCase()}</option>
              ))

              }
            </select>
          </label>
          <label >
            to
            <select value={toCurrency} onChange={e => setToCurrency(e.target.value)} className='text-black w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-500 font-normal'>
              {currencyOptions.map(opt => (
                <option key={opt} value={opt}>{opt.toUpperCase()}</option>
              ))

              }
            </select>
          </label>
        </div>

        <div>
          <p>
            {result} {toCurrency.toUpperCase()}
          </p>
          
        </div>


      </div>
    </main>
  )
}

export default App