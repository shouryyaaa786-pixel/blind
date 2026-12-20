
import React, { useEffect, useRef } from 'react'

function Deuteranopia({ image }) {

    const canRef = useRef(null);

    function draw() {
        const canvas = canRef.current;
        const ctx = canvas.getContext("2d");

        const img = new Image();
        img.src = image;

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            const imgdata = ctx.getImageData(0, 0, canvas.width, canvas.height);

            const data = imgdata.data;

            for (let i = 0; i < data.length; i += 4) {
                let red = data[i];
                let green = data[i + 1];
                let blue = data[i + 2];

                let newR = 0.367 * red + 0.861 * green - 0.228 * blue;
                let newG = 0.280 * red + 0.673 * green + 0.047 * blue;
                let newB = -0.012 * red + 0.043 * green + 0.969 * blue;

                data[i] = newR;
                data[i + 1] = newG;
                data[i + 2] = newB;
            }
            ctx.putImageData(imgdata, 0, 0);
        };

    }
    useEffect(() => { if (image) draw(); }, [image]);
    return (
        <div><canvas ref={canRef}></canvas></div>
    )
}

export default Deuteranopia
