import Link from 'next/link';

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Бүтээгдэхүүнүүд</h1>
      <p className="text-gray-600">Манай дэлгүүрт байгаа бараануудын жагсаалт:</p>
      
      <div className="mt-4">
        <Link href="/products/1" className="text-blue-500 underline block">
          Бүтээгдэхүүн #1 харах
        </Link>
      </div>
    </div>
  );
}