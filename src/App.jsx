import { useState } from 'react'
import InputBox from './InputBox'
import UseCurrencyInfo from './UseCurrencyinfo'
function App() {
  const [amount,setAmount]=useState(0)
  const [from,setfrom]=useState("usd")
  const [to,setto]=useState("pkr")
  const [convertedAmount,setconvertedAmount]=useState(0)
  const CurrencyInfo=UseCurrencyInfo(from)
  const options= Object.keys(CurrencyInfo)
  const Swap=()=>{
    setfrom(to)
    setto(from)
    setconvertedAmount(amount)
    setAmount(convertedAmount)

  }
  const convert=()=>{
    setconvertedAmount(amount*CurrencyInfo(to))
  }
  return (
    <div style={{backgroundImage: `url(https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tiny)`}}>
      <div>
        <div>
          <form onSubmit={(e)=>{
            e.preventDefault();
            convert()
          }}>
            <div>
            <InputBox label="from" 
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency)=>setAmount(amount)}
            selectCurrency={from}
            onAmountChange={(amount)=>setAmount(amount)}
            ></InputBox>
            </div>
                <div>
                  <button type="button" 
                  onClick={Swap}
                  >Swap</button>
                </div>
                <div>

                  <InputBox label="to" 
                  amount={convertedAmount}
                  currencyOptions={options}
                  onCurrencyChange={(currency)=>setto(currency)}
                  selectCurrency={to}
                  amountDisable
                  ></InputBox>
              
                </div>
                <button type="submit" >convert{from.toUpperCase()}to {to.toUpperCase()}</button>
          </form>
        </div>
      </div>
      
    </div>
  );
}

export default App
