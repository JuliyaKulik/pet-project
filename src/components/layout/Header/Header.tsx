import Logotype from '../../../shared/ui/Logotype/Logotype';
import Heart from '../../../shared/assets/images/Heart/Heart';
import ArrowDown from '../../../shared/assets/images/ArrowDown/ArrowDown';
import styles from './Header.module.css';
import ButtonDefault from '../../../shared/ui/ButtonDefault/ButtonDefault';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer} aria-label="Главная страница">
        <Logotype />
      </div>
      <nav className={styles.navMenu}>
        <ButtonDefault name="BYN" styleButton={`${styles.headerBtn} ${styles.headerBtnCurrency}`}>
          <ArrowDown />
        </ButtonDefault>
        <ButtonDefault
          styleButton={`${styles.headerBtn} ${styles.headerBtnFavourite}`}
          ariaLabel="Избранное"
        >
          <Heart />
        </ButtonDefault>
        <ButtonDefault
          name="Войти"
          styleButton={`${styles.headerBtn} ${styles.headerBtnAuth}`}
          ariaLabel="Войти в аккаунт"
        />
      </nav>
    </header>
  );
}
