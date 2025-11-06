import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export default function ImageSlideshow() {
  const images: string[] = [
  "/image1.jpg",
  "/image2.png",
  "/image3.jpg",
];

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const prevImage = () => setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  const nextImage = () => setCurrentIndex((currentIndex + 1) % images.length);

  return (
    <Card className="max-w-md mx-auto mt-8 p-4 text-center">
      <CardHeader>
        <CardTitle>Image Slideshow</CardTitle>
      </CardHeader>
      <CardContent>
        <img src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} className="mx-auto mb-4" />
        <div className="flex justify-between">
          <Button onClick={prevImage}>Previous</Button>
          <Button onClick={nextImage}>Next</Button>
        </div>
      </CardContent>
    </Card>
  );
}
