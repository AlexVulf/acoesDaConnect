import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Inicio from "../Inicio/Inicio";
import AcoesDaConect from "../AcoesDaConect/AcoesDaConect";
import QuemSomos from "../QuemSomos/QuemSomos";
import Perfil from "../Perfil/Perfil";

import styles from "./NavBar.module.scss";

import Logo from "../../assets/logo.png";
import Leco from "../../assets/leco.jpg";

function NavBar() {
    return (
        <BrowserRouter>
            <nav className={styles.navBar}>
                <Link to="/" className={styles.logo}>
                    <img src={Logo} alt="Logo Connect" />
                </Link>

                <ul className={styles.menu}>
                    <li><Link to="/">Início</Link></li>
                    <li><Link to="/acoesDaConect">Ações da Connect</Link></li>
                    <li><Link to="/quemSomos">Quem Somos</Link></li>
                </ul>

                <Link to="/perfil" className={styles.profile}>
                    <img src={Leco} alt="Foto do perfil" />
                </Link>
            </nav>

            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/acoesDaConect" element={<AcoesDaConect />} />
                <Route path="/quemSomos" element={<QuemSomos />} />
                <Route path="/perfil" element={<Perfil />} />
            </Routes>
        </BrowserRouter>
    );
}

export default NavBar;
