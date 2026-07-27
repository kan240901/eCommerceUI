import React from "react";

const HomeSectionCard = ({ image, title, description }) => {
  return (
    <div className="cursor-pointer flex flex-col items-center bg-white rounded-lg shadow-lg p-4 overflow-hidden w-[15rem] mx-3">
      <div>
        <img
          src={image}
          alt={title}
          className="w-full aspect-ratio object-cover rounded-lg shadow-lg"
        />
      </div>
      <div>
        <h3 className="text-lg font-bold text-gray-900 mt-4">{title}</h3>
        <p className="text-gray-600 mt-2 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default HomeSectionCard;
