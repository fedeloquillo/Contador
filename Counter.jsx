import React from 'react';
let counter = 0
function Counter() {
  return (
<div className="grid grid-flow-col gap-5 text-center auto-cols-max">
  <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
    <span className="countdown font-mono text-5xl">
      <span style={{"--value":15}} aria-live="polite" aria-label={counter}>15</span>
    </span>
    dias
  </div>
  <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
    <span className="countdown font-mono text-5xl">
      <span style={{"--value":10}} aria-live="polite" aria-label={counter}>10</span>
    </span>
    horas
  </div>
  <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
    <span className="countdown font-mono text-5xl">
      <span style={{"--value":24}} aria-live="polite" aria-label={counter}>24</span>
    </span>
    minutos
  </div>
  <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
    <span className="countdown font-mono text-5xl">
      <span style={{"--value":59} } aria-live="polite" aria-label={counter}>59</span>
    </span>
    segundos
  </div>
</div>
  )
}

export default Counter;