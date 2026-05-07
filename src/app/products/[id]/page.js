export default async function ProductDetail({ params }) {
  // Next.js-ийн шинэ хувилбарууд дээр params-ийг await хийх ёстой
  const { id } = await params; 

  return (
    <main>
      <h1>Бүтээгдэхүүний ID: {id}</h1>
      <p>Энэ бол {id} дугаартай бүтээгдэхүүн.</p>
    </main>
  );
}
