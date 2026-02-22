/* Code for AllPics page.*/

"use client";
import Card from "../components/Card/Card";
import "./AllPics.css";
import "bootstrap/dist/css/bootstrap.css";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Photo, PexelsResponse } from "../Pexels";

// Get the pixel images for the All photos page.
const PexelGetImages: React.FC = () => {
  // Set up the value to store photos and potential errors.
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [error, setError] = useState<string | null>(null);

  const API_KEY = "Mz0iC21IFLz9HuN8ypIbJ54l8OuGnpW2IsVoQrYBEyagQXt1YeBEA7H0";
  const API_URL = "https://api.pexels.com/v1/search?query=nature&per_page=10";

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch(API_URL, {
          headers: {
            Authorization: API_KEY,
          },
        });

        // If we recieved an error, stop here.
        if (!response.ok) {
          throw new Error(`HTTP Error. Status: ${response.status}`);
        }

        // Otherwise, get the data.
        const data: PexelsResponse = await response.json();
        setPhotos(data.photos);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
        console.log(error);
      }
    };
    fetchImages();
  }, []);

  // Create the photographer cards here.
  return (
    <div className="container" key="10">
      <Image
        src="/logo.svg"
        alt="logo"
        width={75}
        height={75}
        className="imageFixed"
      />
      <h3>All photos</h3>
      {photos.map((photo) => {
        return (
          <Card
            name={photo.photographer}
            title={photo.alt}
            desc={photo.avg_color}
            imageSrc={photo.src.medium}
            portfolioURL={photo.photographer_url}
            key={photo.id}
          ></Card>
        );
      })}
    </div>
  );
};

export default PexelGetImages;
