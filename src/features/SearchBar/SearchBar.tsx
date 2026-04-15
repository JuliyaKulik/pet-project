import styles from './SearchBar.module.css';
import { Input } from '../../shared/ui/Input/Input';
import ButtonDefault from '../../shared/ui/ButtonDefault/ButtonDefault';
import Calendar from '../../shared/ui/Calendar/Calendar';

export default function SearchBar() {
  return (
    <div className={styles.searchContainer}>
      <h2 className={styles.searchTitle}>Найдем жилье для каждого</h2>
      <form
        role="search"
        className={styles.searchForm}
        aria-label="Форма для быстрого поиска жилья"
      >
        <div className={styles.searchFormCity}>
          <Input placeholder="Место, куда хотите отправиться" type="text" onChange={() => {}} />
        </div>
        <div className={styles.anotherSearchForm}>
          <div className={styles.searchDate}>
           <Calendar />
          </div>
          <div className={styles.searchGuests}>
            <Input type="text" value="2 взрослых" onChange={() => {}} />
          </div>
        </div>
        <div className={styles.searchFormBtn}>
          <ButtonDefault name="Найти" ariaLabel="Выполнить поиск" styleButton={styles.searchBtn} />
        </div>
      </form>
    </div>
  );
}
