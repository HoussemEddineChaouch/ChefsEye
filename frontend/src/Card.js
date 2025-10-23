import React from "react";

function Card({ img, similarity, postion }) {
  let name = img.split("/")[2];
  let similar = (similarity * 100).toFixed(2) + "%";

  return (
    <div className="w-[400px] bg-white p-2 border border-gray-900">
      <div className="relative">
        <img
          src={`http://localhost:5000/${img}`}
          alt="item-food"
          className="object-cover"
        />
        <h1 className=" absolute top-1 right-1 text-white bg-gray-900 py-2 px-4 text-sm">
          {similar}
        </h1>
      </div>
      <div className="text-left p-2">
        <div className="flex items-center justify-between my-4">
          <h1 className="font-bold">
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </h1>
          <h2>Postion {postion}</h2>
        </div>
      </div>
    </div>
  );
}

export default Card;
