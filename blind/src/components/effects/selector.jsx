import React,{useState} from 'react'

function Selector() {
    const [effect,setEffect]=useState("none");
  return (


    <div>

        <button className="normal" onClick={()=>{setEffect("none")}}>Normal</button>


        <button className="greyscale" onClick={()=>{setEffect("greyscale(100%)")}}>Grey Scale</button>


        <button className="blur" onClick={()=>{setEffect("blur(5px)")}}>Blur</button>



    </div>
  )
}

export default Selector