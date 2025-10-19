import React from "react";
import './Navbar'
import searchIcon from "./images/searchPNG.png"
import cartIcon from "./images/cart.png"
import heartIcon from "./images/heartpng.png"
import manIcon from "./images/manicon.webp"

            

function Navbar() {
    return (
        <div className="navbar">
            <ul>
            <li><strong>KIDS</strong></li>
            <li><strong>WOMEN</strong></li>
            <li><strong>NEW ARRIVAL</strong></li>
            <li><strong>BESTSELLER</strong></li>
            <li><strong>END OF SEASONS</strong></li>
            </ul>
            
            <div className="icon">
            <img src={searchIcon} alt="" />
            <img src={manIcon} alt="" />
            <img src={heartIcon} alt="" />
            <img src={cartIcon} alt="" />
            </div>



        </div>
    )
}
        
export default Navbar;