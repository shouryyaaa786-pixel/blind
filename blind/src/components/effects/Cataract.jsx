import React,{useRef,useState,useEffect} from 'react'



const Cataract= ({image}) => {

const canRef=useRef(null);

function draw(){
    const canvas=canRef.current
    const ctx=canvas.getContext("2d");

    const img=new Image();
    img.src=image;

    img.onload=()=>{
        canvas.width=img.width;
        canvas.height=img.height;
        ctx.filter="blur(3px)"
        
        ctx.drawImage(img,0,0);
        ctx.filter("none");

        ctx.fillStyle="rgba(255,255,255,0.3)";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        




    }
}

 useEffect(()=>{if(image)draw();},[image]);


  return (
    <div><canvas ref={canRef}></canvas></div>
  )
}

export default Cataract