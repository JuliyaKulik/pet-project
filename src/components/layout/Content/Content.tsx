import SearchBar from '../../../features/SearchBar/SearchBar';
import MainImage from '../../../shared/assets/images/MainImage/MainImage';
import styles from './Content.module.css';

export default function Content() {
  return (
    <main className={styles.mainContent}>
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <MainImage />
        </div>
        <h1 className={styles.heroTitle}>Путешествуй по Беларуси с удовольствием</h1>
        <div className={styles.searchSection} aria-label="Поиск жилья">
          <SearchBar />
        </div>
      </section>
    </main>
  );
}
