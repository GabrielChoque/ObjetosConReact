

import './Controls.scss'
export const Controls = ({onColor, onMetal, metal}: any)=>(
  <div className="controls-panel">
    <h3> Configuración</h3>
       <div className="color-group">
           { ['#2563eb', '#dc2626', '#16a34a'].map(c => (
               <button
                   key={c}
                   onClick={() => onColor(c)}
                   style={{background:c}}
               />
           ))}
       </div>
      <input
      type = "range"
      min="0"
      max="1"
      value={metal}
      onChange={(e)=> onMetal(parseFloat(e.target.value))}
      />
  </div>
);