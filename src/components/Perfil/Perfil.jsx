import ImgPerfil from '../../assets/leco.jpg'
import styles from './Perfil.module.scss'

function Perfil() {
    return (
        <section className={styles.container}>
            <article className={styles.card}>
                <div className={styles.avatar}>
                    <img src={ImgPerfil} alt="Foto de perfil do voluntário" />
                </div>

                <div className={styles.info}>
                    <h2>Alex Sandro Vulf</h2>
                    <h3>Voluntário Ativo</h3>

                    <p className={styles.bio}>
                        Apaixonado por fazer a diferença na comunidade. Acredito que pequenas ações
                        podem transformar vidas e estou sempre em busca de novas oportunidades para ajudar.
                    </p>

                    <address className={styles.meta}>
                        <span>Indaiatuba - SP</span>
                        <span>alex@alex.com</span>
                        <span>Membro desde Janeiro de 2024</span>
                    </address>

                    <ul className={styles.tags}>
                        <li>Educação</li>
                        <li>Meio Ambiente</li>
                        <li>Assistência Social</li>
                        <li>Programação</li>
                    </ul>
                </div>
            </article>
        </section>
    )
}

export default Perfil
