/* Code for Input textbox component.*/

import "./TextBox.css";

// Make the Props
interface TextBoxProps {
  inputType: string;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className: string;
}

// Add the inputs. Use div tags to separate each one since we can have multiple.
const TextBox = ({ inputType, handleInputChange, className }: TextBoxProps) => {
  return (
    <input
      type={inputType}
      className={className + " input-format"}
      onChange={handleInputChange}
    />
  );
};

export default TextBox;
