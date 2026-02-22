/* Code for Button component*/

import { ReactNode } from "react";
import "./Button.css";

// Make the Props
interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  disabled: boolean;
}

// And now add the button.
const Button = ({ children, onClick, disabled }: ButtonProps) => {
  return (
    <button
      type="button"
      className="button-format"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
