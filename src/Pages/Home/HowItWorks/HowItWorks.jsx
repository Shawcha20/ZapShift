import React from "react";
import DelivaryVan from "../../../assets/delivery-van.png";
import Card from "../../../Components/Card/Card";
export default function HowItWorks() {
  const data = [
    {
      imageUrl: DelivaryVan,
      heading: "Booking pick and Drop",
      description: "this is a description",
    },
    {
      imageUrl: DelivaryVan,
      heading: "Booking pick and Drop",
      description: "this is a description",
    },
    {
      imageUrl: DelivaryVan,
      heading: "Booking pick and Drop",
      description: "this is a description",
    },
    {
      imageUrl: DelivaryVan,
      heading: "Booking pick and Drop",
      description: "this is a description",
    },
  ];
  return (
    <div className="max-w-6xl mx-auto">
        <div className="my-5 mx-2">
            <h1 className="text-secondary font-bold  text-3xl">How it Works</h1>
        </div>
      <div className="flex justify-around gap-5 flex-wrap">
        {data.map((product, index) => {
          return (
            <Card
              imageUrl={product.imageUrl}
              heading={product.heading}
              des={product.description}
            ></Card>
          );
        })}
      </div>
    </div>
  );
}
