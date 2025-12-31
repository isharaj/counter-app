import React, { useState } from 'react';
import './App.css';
import Button from './Button';
import CounterDisplay from './CounterDisplay';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <h1>Component-Based Counter App</h1>
      
      <CounterDisplay count={count} />

      <div className="button-container" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px',
        margin: '20px 0'
      }}>
        <Button onClick={decrement} variant="decrement">
          - Decrease
        </Button>
        <Button onClick={reset} variant="reset">
          Reset
        </Button>
        <Button onClick={increment} variant="increment">
          + Increase
        </Button>
      </div>
    </div>
  );
}

export default App;
