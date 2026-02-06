import ImgPerfil from '../../assets/leco.jpg'
import styles from './Perfil.module.scss'

function Perfil() {
    return (
        <section className={styles.containerTelaPerfil}>
            <article>
                <img src={ImgPerfil} alt="imagem de perfil" />
                <div className={styles.cardInfo}>
                    <h2>Alex Sandro Vulf</h2>
                    <h3>Voluntario Ativo</h3>

                    <p className={styles.paragrafo}>Apaixonado por fazer a diferença na comunidade. Acredito que pequenas ações podem transformar vidas e estou sempre em busca de novas oportunidades para ajudar.</p>
                    
                    <address>
                        <p>Indaiatuba - SP</p>
                        <p>alex@alex.com</p>
                        <p>Membro desde Janeiro de 2024</p>
                    </address>

                    <ul className={styles.listInteresses}>
                        <li> Educação</li>
                        <li>Meio Ambiente</li>
                        <li>Assistência Social</li>
                        <li>Programador</li>
                    </ul>

                </div>
            </article>
        </section>
    )
}
export default Perfil