import React, { useState } from 'react';

// Componente 1: Encabezado 
function Encabezado() {
  return (
    <div style={{ textAlign: 'center', backgroundColor: '#000', color: '#fff', padding: '15px' }}>
      <h1>Vinilos del Bío Bío</h1> 
      <p>¡Puro ruido en formato físico!</p> 
    </div>
  );
}

// Componente 2: Tarjeta de producto 
function TarjetaProducto({ cantidad }) {
  const precio = 18000; 
  const total = precio * cantidad; 

  return (
    <div style={{ border: '3px solid black', padding: '20px', width: '300px', margin: '20px auto', textAlign: 'center', backgroundColor: '#fff' }}>
      <h2>Vinilo The Exploited</h2> 
      
      {/* ¡LA RUTA SE PONE ASÍ! Solo el nombre del archivo con un slash al principio */}
      <img 
        src="/TheExploitedVinilo.png" 
        alt="Vinilo" 
        style={{ width: '100%', filter: 'contrast(120%)' }} 
      /> 
      
      <p>Precio: ${precio}</p> 
      <p>Cantidad: {cantidad}</p> 
      <h3 style={{ color: 'red' }}>Total a pagar: ${total}</h3> 
    </div>
  );
}

// Componente App que une todo
export default function App() {
  const [cantidadUsuario, setCantidadUsuario] = useState(0);

  const manejarCambio = (evento) => {
    setCantidadUsuario(evento.target.value);
  };

  return (
    <div style={{ fontFamily: 'monospace', backgroundColor: '#e0e0e0', minHeight: '100vh', paddingBottom: '20px' }}>
      
      <Encabezado /> 
      
      <div style={{ textAlign: 'center', margin: '30px 0' }}>
        <label style={{ fontSize: '18px', fontWeight: 'bold' }}>
          ¿Cuántas copias llevas?: 
          <input 
            type="number" 
            value={cantidadUsuario} 
            onChange={manejarCambio} 
            min="0"
            style={{ padding: '5px', fontSize: '18px', width: '60px', marginLeft: '10px' }}
          /> 
        </label>
      </div>

      <TarjetaProducto cantidad={cantidadUsuario} /> 
    </div>
  );
}