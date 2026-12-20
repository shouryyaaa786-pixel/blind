import React, { useState,useRef } from 'react'
import "./homepage.css"
import Selector from '../effects/selector';
import Tunnel from '../effects/tunnel';
import Cataract from '../effects/Cataract';
import Macular from '../effects/Macular';
import Tritanopia from '../effects/colourblind/Tritanopia';
import Protanopia from '../effects/colourblind/Protanopia';
import Deuteranopia from '../effects/colourblind/Deuteranopia';
import Completeblind from '../effects/completeblind';
function Homepage() {

  const[image,setImage]=useState(null);
  const[effect,setEffect]=useState("none");
  const[showtnl,setShowtnl]=useState(false);
  const[showblr,setShowblr]=useState(false);
  const[showmcl,setShowmcl]=useState(false);
  const[showTri,setShowTri]=useState(false);
  const[showPro,setShowPro]=useState(false);
  const[showDeu,setShowDeu]=useState(false);
  const[makeblind,setMakeBlind]=useState(false);

  const canvasRef=useRef(null);
  return (
    <div className='homepage'>
        <h2>Human vision</h2>
        <div className="human">
        <h3>Tunnel vision</h3>
        <h3>Cataracts</h3>
        </div>
          <div className="human">
        <h3>Colour Blindnes</h3>
        <h3>Macular Degenration</h3>
        </div>


        <h2>Animal vision</h2>
        <div className="animal">
        <h3>Snakes</h3>
        <h3>Bee</h3></div>

         <div className="animal">
        <h3>Dogs</h3>
        <h3>Eagles</h3>
        </div>




        <input type="file" accept="image/*" onChange={(e)=>setImage(URL.createObjectURL(e.target.files[0]))}></input>

        {image&&<img src={image} style={{filter:effect}}/>}

        <button onClick={()=>setShowtnl(true)}>show tnl</button>
        {showtnl&&<Tunnel image={image}/>}

        <button onClick={()=>setShowblr(true)}>show blr</button>
        {showblr&&<Cataract image={image}/>}

         <button onClick={()=>setShowmcl(true)}>macular</button>
        {showmcl&&<Macular image={image}/>}

         <button onClick={()=>setShowTri(true)}>Trianopia</button>
        {showTri&&<Tritanopia image={image}/>}
        <button onClick={()=>setShowPro(true)}>Protanopia</button>
        {showPro&&<Protanopia image={image}/>}
        <button onClick={()=>setShowDeu(true)}>Deuteranopia</button>
        {showDeu&&<Deuteranopia image={image}/>}

        <button onClick={()=>setMakeBlind(true)}>Full blind</button>
        {makeblind&&<Completeblind image={image}/>}


        <canvas ref={canvasRef}></canvas>

        <Selector setEffect={setEffect}/>
        



    </div>
  )
}

export default Homepage