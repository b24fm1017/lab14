"use client"; // Дасгал 7: Client component [cite: 242]
import { useEffect, useState } from 'react';
import { getProducts, createProduct} from '../services/productClient';
import Link from 'next/link';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ title: '', price: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProduct(formData); // Дасгал 8: POST хийх [cite: 243]
    setFormData({ title: '', price: '' });
    fetchData(); // List-ийг refresh хийх [cite: 243]
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Бүтээгдэхүүний жагсаалт</h1>
      
      {/* Дасгал 7: Create Form UI [cite: 242] */}
      <form onSubmit={handleSubmit} className="mb-8 border p-4 rounded">
        <input 
          placeholder="Title" 
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          className="border mr-2 p-1"
        />
        <input 
          placeholder="Price" 
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({...formData, price: e.target.value})}
          className="border mr-2 p-1"
        />
        <button type="submit" className="bg-blue-500 text-white p-1 px-4 rounded">Нэмэх</button>
      </form>

      {/* Дасгал 6: List rendering [cite: 241] */}
      <div className="grid gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded shadow">
            <h2 className="font-semibold">{p.title}</h2>
            <p>{p.price}₮</p>
            <Link href={`/products/${p.id}`} className="text-blue-600 underline">Дэлгэрэнгүй</Link>
          </div>
        ))}
      </div>
    </div>
  );
}