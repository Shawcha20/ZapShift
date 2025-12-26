import React from "react";

export default function Card({imageUrl, heading, des}) {
  return (
    <div className="card bg-base-100 w-60 shadow-sm flex flex-col gap-4 p-5">
     <div className="">
        <img
          src={imageUrl}
          alt="Shoes"
          width={40}
        />
      </div>
      <div >
        <h2 className="card-title text-secondary font-semibold">{heading}</h2>
        </div>
        <div>
        <p className="text-base-200">
         {des}
        </p>
      </div>
    </div>
  );
}



