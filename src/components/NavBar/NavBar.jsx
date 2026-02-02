import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Inicio from "../Inicio/Inicio"
import AcoesDaConect from "../AcoesDaConect/AcoesDaConect"
import QuemSomos from "../QuemSomos/QuemSomos"
import Perfil from "../Perfil/Perfil"

import Logo from "../../assets/logo.png"
import Leco from "../../assets/leco.jpg"


function NavBar() {
    return (
        <BrowserRouter>
        <> 
            <nav className="nav-bar">
                <img src={Logo} alt="Logo" />
                <ul>
                    <li><Link to="/">Início</Link></li>
                    <li><Link to="/acoes-da-conect">Ações da Conect</Link></li>
                    <li><Link to="/quem-somos">Quem Somos</Link></li>
                </ul>

                <img src={Leco} alt="Leco" />
            </nav>

        
        </>
        </BrowserRouter>
    )
}
export default NavBar