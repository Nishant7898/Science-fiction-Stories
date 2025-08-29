import React, { useEffect, useState } from "react";

const Cards = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const apiUrl = import.meta.env.VITE_STORY_API;

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <div className="px-20 py-2">
      <div className="grid w-full  px-10 grid-cols-4 gap-4">
        {products.slice(0, visibleCount).map((product) => (
          <div
            key={product._id}
            className="bg-gradient-to-r w-[12rem] h-[15rem] border from-indigo-500 to-sky-300 flex flex-col items-center justify-center p-2"
          >
            {product.Image?.[0] && (
              <img
                src={`https://ik.imagekit.io/dev24/${product.Image[0]}`}
                alt={product.Title}
                className="max-w-full max-h-24 object-contain mb-2 cursor-pointer"
                onClick={() =>
                  window.open(
                    `https://ik.imagekit.io/dev24/${product.Image[0]}`,
                    "_blank"
                  )
                }
              />
            )}
            <p className="text-gray-500 p-2 rounded-full mt-2 text-center bg-white font-semibold">{product.Title}</p>
            
          </div>
        ))}
      </div>
      {visibleCount < products.length && (
        <div className="flex justify-center mt-4">
          <button
            onClick={loadMore}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Cards;
