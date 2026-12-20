import React,{useRef,useEffect} from 'react'

const Macular = ({image}) => {
    const canRef=useRef(null);

    function draw(){
        const canvas=canRef.current;
        const ctx=canvas.getContext("2d");

        const img=new image();
        img.src=image;


        img.onload=()=>{
            canvas.width=img.width;
            canvas.height=img.height;

            ctx.drawImage(img,0,0);

            
        }

        

        
    }
  return (
    <div>Macular</div>
  )
}

export default Macular