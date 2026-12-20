import {useEffect,useRef} from 'react'

function Completeblind() {
     const canRef=useRef(null);
        function draw(){
            const canvas=canRef.current;
            const ctx=canvas.getContext("2d");
    
            const img=new Image();
            img.src=image;
            img.onload=()=>{
                canvas.width=img.width;
                canvas.height=img.height;
                ctx.drawImage(img,0,0);
                
                const gradient=ctx.createRadialGradient(
                    canvas.width/2,canvas.height/2,50,
                    canvas.width/2,canvas.height/2,canvas.width/2
    
                );
    
                // gradient.addColorStop(0.5,"transparent");
                // gradient.addColorStop(0.7,"transparent");
                gradient.addColorStop(1,"black");
    
                ctx.fillStyle=gradient;
            ctx.fillRect(0,0,canvas.width,canvas.height);
    
            }
            
        }
    
        useEffect(()=>{if(image)draw();},[image]);
  return (
    <div>completeblind</div>
  )
}
export default Completeblind