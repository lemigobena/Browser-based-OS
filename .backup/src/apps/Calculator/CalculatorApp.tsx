'use client';
import React, { useState } from 'react';
export default function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const handleNum = (num: string) => setDisplay(prev => prev === '0' ? num : prev + num);
  const clear = () => setDisplay('0');
  const calculate = () => { try { setDisplay(eval(display).toString()); } catch (e) { setDisplay('Error'); } };
  return (
    <div className="calculator-container">
      <div className="calc-display">{display}</div>
      <div className="calc-grid">
        {['7', '8', '9', '/'].map(v => <button key={v} onClick={() => handleNum(v)}>{v}</button>)}
        {['4', '5', '6', '*'].map(v => <button key={v} onClick={() => handleNum(v)}>{v}</button>)}
        {['1', '2', '3', '-'].map(v => <button key={v} onClick={() => handleNum(v)}>{v}</button>)}
        {['0', 'C', '=', '+'].map(v => (
          <button key={v} onClick={v === 'C' ? clear : (v === '=' ? calculate : () => handleNum(v))} className={v === '=' ? 'calc-equal' : ''}>{v}</button>
        ))}
      </div>
    </div>
  );
}
