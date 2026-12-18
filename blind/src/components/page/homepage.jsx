import React from 'react'
import "./homepage.css"
function Homepage() {
  return (
    <div className='homepage'>
        <h2>Human vision</h2>
        <div class="human">
        <h3>Tunnel vision</h3>
        <h3>Cataracts</h3>
        </div>
          <div class="human">
        <h3>Colour Blindnes</h3>
        <h3>Macular Degenration</h3>
        </div>


        <h2>Animal vision</h2>
        <div class="animal">
        <h3>Snakes</h3>
        <h3>Bee</h3></div>

         <div class="animal">
        <h3>Dogs</h3>
        <h3>Eagles</h3>
        </div>




        <input type="file" accept="image/*"></input>
    </div>
  )
}

export default Homepage