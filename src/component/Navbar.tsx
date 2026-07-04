import type { JSX} from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

  
const Navbar = (): JSX.Element => {
    return (<nav className="bg-[#1A120B] text-white p-5 flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
             <div className="logo-container">
        <img src={logo} alt="Coffee House Logo" className="w-12 h-12 object-contain" />
            <h1  className="text-2xl font-bold text-[#D2B48C]">Brew cafe</h1>
              </div>
            <ul className="flex space-x-4">
                <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
                <li><Link to="/about" className="hover:text-gray-300">About</Link></li>
                <li><Link to="/menu" className="hover:text-gray-300">Menu</Link></li>
                <li><Link to="/contacts" className="hover:text-gray-300">Contacts</Link></li>
            </ul>
            <button className="bg-[#D2691E] text-white py-2 px-4 rounded hover:bg-[#A0522D]">
                Order Now
            </button>
        </div>
    </nav>)
}

export default Navbar;