'use client'
// import { error } from "console";
import { useState, useEffect } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  info: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error,setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
    const myApi = 'https://688c2ab6cd9d22dda5cc3ef1.mockapi.io/shoppinglist';


    throw new Error("error detected ")
      const response = await fetch(myApi);
      const data = await response.json();
       console.log("API Response:", data);
      setProducts(data);
    } catch (err:any) {
      setError(err.message)
      console.error("Failed to fetch products:", err.message);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      {loading ? (
        <p>Loading Products...</p>
      ) 
      
      : error ? (
        <p>{error}</p>
      )
      : (
        <div className="product-grid bg-green-300 font-bold text-green-700 font-sans">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <p>{product.info}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
