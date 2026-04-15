export interface IButtonDefault {
  name?: string;
  handleClick?: () => void;
  styleButton?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'outline' | 'continue';
  ariaLabel?: string;
  children?: React.ReactNode;
  status?: boolean;
}

export interface IInput {
  title?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onClick?: () => void;
  className?: string;
  value?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'tel';
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  required?: boolean;
}
