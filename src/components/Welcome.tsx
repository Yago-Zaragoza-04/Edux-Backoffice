import { useState } from 'react';
import './Welcome.css';

interface WelcomeProps {
  name?: string;
}

export default function Welcome({ name = 'Usuario' }: WelcomeProps) {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="welcome">
      <h1>¡Bienvenido, {name}! 👋</h1>
      <p className="subtitle">Este es un componente React dentro de Astro</p>
      
      <button 
        className="toggle-btn"
        onClick={() => setShowMessage(!showMessage)}
      >
        {showMessage ? 'Ocultar' : 'Mostrar'} Mensaje
      </button>
      
      {showMessage && (
        <div className="message">
          <p>
            🚀 Astro + React es una combinación poderosa que te permite:
          </p>
          <ul>
            <li>✅ Crear sitios web ultra rápidos</li>
            <li>✅ Usar componentes interactivos de React</li>
            <li>✅ Generar HTML estático por defecto</li>
            <li>✅ Hidratar JavaScript solo cuando es necesario</li>
          </ul>
        </div>
      )}
    </div>
  );
}
