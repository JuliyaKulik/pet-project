import type { IButtonDefault } from '../../../types/types';
import style from './ButtonDefault.module.css';

export default function ButtonDefault({
  name,
  handleClick,
  styleButton,
  type = 'button',
  ariaLabel,
  children,
  status = true,
}: IButtonDefault) {
  if (handleClick) {
    return (
      <button
        type={type}
        onClick={() => handleClick()}
        className={`${style.button} ${styleButton}`}
        aria-label={ariaLabel}
        disabled={!status}
      >
        {name && <span>{name}</span>}
        {children}
      </button>
    );
  }

  return (
    <button type={type} className={`${style.button} ${styleButton}`}>
      {name && <span>{name}</span>}
      {children}
    </button>
  );
}
