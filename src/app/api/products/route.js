import { NextResponse } from 'next/server';

// Дасгал 1: In-memory database үүсгэх
let products = [
  { id: 1, title: 'iPhone 15', price: 3500000, description: 'Apple flagship' },
  { id: 2, title: 'Samsung S24', price: 3200000, description: 'Samsung flagship' },
];

// Дасгал 2: GET /api/products
export async function GET() {
  // --- SERVER-ONLY ENV АШИГЛАХ ХЭСЭГ ---
  // NEXT_PUBLIC_ гэж эхлээгүй тул энэ нь зөвхөн энд (Server-side) ажиллана.
  const secret = process.env.SECRET_TOKEN;
  
  // Сервер талын консол дээр хэвлэж шалгах (Browser-ийн console дээр харагдахгүй)
  console.log("API Log: Secret token used for this request is:", secret);
  // ------------------------------------

  return NextResponse.json(products);
}

// Дасгал 3 & 4: POST /api/products болон Error handling
export async function POST(request) {
  try {
    const body = await request.json();
    
    // Мэдээлэл дутуу ирсэн эсэхийг шалгах
    if (!body.title || !body.price) {
      return NextResponse.json(
        { error: { message: "Title болон Price заавал байх ёстой" } }, 
        { status: 400 }
      );
    }

    const newProduct = {
      id: Date.now(),
      ...body
    };
    
    products.push(newProduct);
    
    // Амжилттай болсон бол 201 статус буцаана
    return NextResponse.json(newProduct, { status: 201 }); 
    
  } catch (err) {
    // Алдаа гарвал 500 статус буцаана
    return NextResponse.json(
      { error: { message: "Сервер талын алдаа гарлаа" } }, 
      { status: 500 }
    );
  }
}