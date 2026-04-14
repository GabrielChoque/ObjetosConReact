import { useState } from 'react'

import './App.css'
import {Scene} from "./components/3d/Scene.tsx";
import {Controls} from "./components/ui/Controls.tsx";

function App() {
  const [color, setColor] = useState('#2563eb');
  const [metal, setMetal] = useState(0.5);


  return (
    <div className="app-main">
      <Scene color ={color}  metalness = {metal} />
      <Controls
          onColor={setColor}
          onMetal={setMetal}
          metal = {metal}
        />
    </div>
  );
}

export default App
