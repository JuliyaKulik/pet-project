import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from "react-datepicker";
import { ru } from "date-fns/locale/ru";
import { Input } from '../Input/Input';
import styles from './Calendar.module.css';

registerLocale("ru", ru);

export default function Calendar() {
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [startDate, endDate] = dateRange;

  const onChange = (dates: [Date | null, Date | null]) => {
    setDateRange(dates);
  };

  return (
    <DatePicker
      onChange={onChange}
      startDate={startDate}
      endDate={endDate}
      selectsRange
      monthsShown={2}
      dateFormat="dd.MM.yyyy"
      placeholderText="Выберите дату заезда - выезда"
      minDate={new Date()}
      locale="ru"
      customInput={<Input />}
      isClearable
      wrapperClassName={styles.customWrapper}
    />
  );
}