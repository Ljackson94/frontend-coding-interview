/*Code for creating the photographer card*/

import "./Card.css";
import Image from "next/image";
import Star from "./Star";
import { useState } from "react";
import "../../globals.css";

// Create the liked/unliked state for the star.
const StarButton = () => {
  const [isLiked, setLike] = useState(false);

  return (
    <Star
      color={isLiked ? "#FFD600" : "none"}
      size={20}
      strokeColor={isLiked ? "#FFD600" : "#9CA3AF"}
      onClick={() => setLike(!isLiked)}
    />
  );
};

interface CardProps {
  name: string;
  title: string;
  desc: string;
  imageSrc: string;
  portfolioURL: string;
}

const Card = ({ name, title, desc, imageSrc, portfolioURL }: CardProps) => {
  return (
    <div className="card">
      <StarButton />
      <Image
        src={imageSrc}
        alt={name}
        width={75}
        height={75}
        className="image-card"
      />
      <div className="text-container">
        <span className="global-font-title">{name}</span>
        <span className="global-font">{title}</span>
        <div className="square-container">
          <span className="global-font">{desc}</span>
          <div className="square" style={{ backgroundColor: desc }} />
        </div>
      </div>
      <div className="name-row">
        <a
          href={portfolioURL}
          target="_blank"
          rel="noreferrer"
          className="link-format link-font"
        >
          <Image
            src="/links.svg"
            alt="links"
            width={12}
            height={12}
            className="image-link"
          />
          Portfolio
        </a>
      </div>
    </div>
  );
};

export default Card;
