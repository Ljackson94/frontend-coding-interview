/* Create a star to use for the like button.*/
import "./Card.css";

interface StarProps {
  color: string;
  size: number;
  strokeColor: string;
  onClick: () => void;
}

const Star = ({ color, size, strokeColor, onClick }: StarProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    stroke={strokeColor}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="button-like"
    onClick={onClick}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default Star;
