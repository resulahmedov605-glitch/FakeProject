import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const Home = ({ setCurrentState }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("An error occurred while fetching products. Please try again later.");
        }

        return response.json();
      })
      .then((data) => setProducts(data))
      .catch((fetchError) => {
        const errorMessage =
          fetchError?.message ||
          "An error occurred while fetching products. Please try again later.";

        setError(errorMessage);
        toast.error(errorMessage);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar setCurrentState={setCurrentState} />
      <section className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50 px-4 py-10 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              New Products
            </h1>
            <p className="text-gray-600">
              New products from the FakeStore API in a modern card format.
            </p>
          </div>

          {loading && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl bg-gray-200"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-orange-800">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Home;
