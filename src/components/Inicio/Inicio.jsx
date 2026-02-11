import ImgInicial from "../../assets/img-tela-inicial.png";
import styles from "./Inicio.module.scss";

function Inicio() {
  return (
    <section className={styles.containerTelaInicial}>
      <div className={styles.content}>
        <h1>Projetos Sociais que transformam</h1>
        <p>
          Conectamos sua empresa com projetos sociais impactantes. Juntos,
          criamos mudanças reais na comunidade.
        </p>
      </div>

      <div className={styles.imageWrapper}>
        <img
          src={ImgInicial}
          alt="Mãos segurando símbolos de projetos sociais"
        />
      </div>
    </section>
  );
}

export default Inicio;