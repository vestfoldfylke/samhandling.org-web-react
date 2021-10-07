import React from "react";
import samhandling from '../assets/samhandling2.jpg'
import fylkesvåpen  from '../assets/fylkesvåpen.png'

function Header() {
    return(
        <div className="image-container">
            {/*<img src={samhandling} alt="Samhandling" />*/}
            <img src={fylkesvåpen} alt="Fylkesvåpen" />
        </div>
         
    );
  }
  
  export default Header;