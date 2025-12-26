import React from "react";

export default function OurServicesCard({
  imageUrl,
  heading,
  des,
  bg = false,
}) {
  return (
    <div
      className={`card  max-md:w-60 w-auto justify-center items-center shadow-sm flex flex-col gap-4 p-5 ${
        bg ? "bg-[#c9e97a]" : "bg-white"
      }`}
    >
      <div
        className="w-16 h-16 rounded-full 
                bg-gradient-to-b from-blue-100 to-white-200
                flex items-center justify-center"
      >
        <img src={imageUrl} alt="Shoes" width={40} />
      </div>
      <div>
        <h2 className="card-title text-secondary font-semibold">{heading}</h2>
      </div>
      <div>
        <p className="text-base-200">{des}</p>
      </div>
    </div>
  );
}
