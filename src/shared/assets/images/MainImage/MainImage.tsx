import village from './village.jpeg';
import styles from './MainImage.module.css';

function MainImage() {
  return <img src={village} className={styles.villageImg} alt="Деревня на берегу реки" />;
}

export default MainImage;
