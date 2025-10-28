import { useState } from 'react';
import './Counter.css';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h2>Contador Interactivo con React</h2>
      <div className="counter-display">
        <button onClick={() => setCount(count - 1)}>-</button>
        <span className="count">{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <button className="reset" onClick={() => setCount(0)}>
        Reiniciar
      </button>
    </div>
  );
}
