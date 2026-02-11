import Waths from '../../assets/whatsApp.png'
import Insta from '../../assets/instagran.png'
import Linkedin from '../../assets/linkedin.png'
import Logo from '../../assets/logo.png'

import styles from './Footer.module.scss'

function Footer() {
    return (
        <footer>
            <div>
                <img src={Logo} alt="" />
                <h2>Connect</h2>
            </div>
            <p>
                © 2026 Vai na Web & Empower. Todos os direitos reservados. Projeto destinado exclusivamente a fins educativos.
            </p>
            <nav className={styles.navFooter}>
                <img src={Waths} alt="" />
                <img src={Insta} alt="" />
                <img src={Linkedin} alt="" />
            </nav>
            

        </footer>
    )
}
export default Footer