import React from "react";
import samhandling from '../assets/samhandling2.jpg'

function Header() {
    return(
        <div className="image-container">
            <img src={samhandling} alt="Samhandling" />
        </div>
         
    );
  }
  
  export default Header;