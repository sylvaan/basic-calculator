import React, { useState } from 'react';
import './App.css';

function App() {
  const [total, setTotal] = useState<number>(0);
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const getNumber = (): number => {
    const num = parseFloat(inputValue);
    return isNaN(num) ? 0 : num;
  };

  const handleAdd = () => {
    setTotal((prev) => prev + getNumber());
  };

  const handleSubtract = () => {
    setTotal((prev) => prev - getNumber());
  };

  const handleMultiply = () => {
    setTotal((prev) => prev * getNumber());
  };

  const handleDivide = () => {
    const num = getNumber();
    if (num === 0) {
      alert("Cannot divide by zero");
      return;
    }
    setTotal((prev) => prev / num);
  };

  const handleReset = () => {
    setTotal(0);
    setInputValue('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Basic Calculator</h1>
        
        <div className="calculator-container">
          <div className="display-area">
            <h2>Total: {total}</h2>
          </div>

          <div className="input-area">
            <input 
              type="number" 
              value={inputValue} 
              onChange={handleInputChange} 
              placeholder="Enter a number"
            />
          </div>

          <div className="buttons-area">
            <button onClick={handleAdd}> Add </button>
            <button onClick={handleSubtract}> Subtract </button>
            <button onClick={handleMultiply}> Multiply </button>
            <button onClick={handleDivide}> Divide </button>
          </div>

          <div className="reset-area">
             <button onClick={handleReset} className="reset-btn">Reset</button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
