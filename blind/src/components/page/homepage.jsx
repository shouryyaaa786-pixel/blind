import React, { useState } from 'react'
import "./homepage.css"
function Homepage() {

  const[image,setImage]=useState(null);
  const[effect,setEffect]=useState("none");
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
    </div>
  )
}

export default Homepage