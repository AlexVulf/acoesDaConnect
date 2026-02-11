import { useState } from "react"

import Mutirao from '../../assets/multirao.png'
import Aulas from '../../assets/aulas.png'
import Conecta from '../../assets/conecta.png'
import Esporte from '../../assets/esporte.png'
import Familia from '../../assets/familia.png'
import Futuro from '../../assets/futuro.png'
import styles from './AcoesDaConect.module.scss'

function AcoesDaConect() {

    const [cards, setcards] = useState([
        {
            id: 1,
            img: Mutirao,
            titulo: "Mutirão de Reciclagem",
            informacao: "Coletar materiais recicláveis e orientar sobre descarte consciente.",
            botao: "Quero participar",
        },
            {
            id: 2,
            img: Aulas,
            titulo: "Aulas de Tecnologia",
            informacao: "Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital.",
            botao: "Quero participar",
        },
            {
            id: 3,
            img: Esporte,
            titulo: "Esporte e Inclusão",
            informacao: "Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens.",
            botao: "Quero participar",
        },
            {
            id: 4,
            img: Familia,
            titulo: "Instituto grande familia",
            informacao: "Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade.",
            botao: "Quero participar",
        },
            {
            id: 5,
            img: Futuro,
            titulo: "Projeto Futuro na Escola",
            informacao: "Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura.",
            botao: "Quero participar",
        },
            {
            id: 6,
            img: Conecta,
            titulo: "Instituto Conecta Jovem",
            informacao: "Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital.",
            botao: "Quero participar",
        },
    ])
    return (
        <section className={styles.conteinerDeAcoes}>
            <div className={styles.tituloacoes}>
                <h2>Ações da Connect</h2>
                <p>Junte-se a quem acredita na mudança. Apoie, participe e transforme vidas através de ações sociais que geram impacto real nas comunidades.</p>
            </div>

            <section className={styles.conteinerCardsAcoes}>

                {
                    cards.map((item) => (
                        <article className={styles.cardsdeacoes} key={item.id}>
                            <img src={item.img} alt="" />
                            <h3>{item.titulo}</h3>
                            <p>{item.informacao}</p>
                            <button>{item.botao}</button>
                        </article>
                    ))
                }

            </section>    
        </section>
    )
}
export default AcoesDaConect