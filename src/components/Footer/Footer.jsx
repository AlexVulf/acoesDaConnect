import Waths from '../../assets/whatsApp.png'
import Insta from '../../assets/instagran.png'
import Linkedin from '../../assets/linkedin.png'
import Logo from '../../assets/logo.png'

import styles from './Footer.module.scss'

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.left}>
                <img src={Logo} alt="Logo Connect" />
                <span>Connect</span>
            </div>

            <p className={styles.center}>
                © 2026 Vai na Web & Empower. Todos os direitos reservados.
                Projeto destinado exclusivamente a fins educativos.
            </p>

            <nav className={styles.right} aria-label="Redes sociais">
                <img src={Waths} alt="WhatsApp" />
                <img src={Insta} alt="Instagram" />
                <img src={Linkedin} alt="LinkedIn" />
            </nav>
        </footer>
    )
}

export default Footer