import React, { useState, useEffect } from 'react';

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.freeapi.app/api/v1/public/randomproducts')
      .then(res => res.json())
      .then(data => {
        if (data?.data?.data) {
          setProducts(data.data.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f8f8] font-sans text-sm pb-20">
      {/* Header */}
      <header className="bg-white border-b-2 border-red-600 sticky top-0 z-50">
        <div className="bg-black text-white text-xs py-1 px-4 flex justify-between items-center">
          <span>全品送料無料 (Free Shipping on All Items)</span>
          <div className="flex gap-4">
            <span className="hover:text-red-400 cursor-pointer">ログイン (Login)</span>
            <span className="hover:text-red-400 cursor-pointer">カート (Cart) [0]</span>
          </div>
        </div>
        <div className="flex justify-between items-center py-4 px-6 max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-red-600 tracking-tighter">
            MEGA<span className="text-black">MART</span>
          </h1>
          <div className="flex-1 max-w-2xl mx-10 flex">
            <input 
              type="text" 
              placeholder="何をお探しですか？ (What are you looking for?)" 
              className="w-full border-2 border-red-600 px-4 py-2 outline-none rounded-l-md font-bold text-gray-700 focus:ring-2 ring-red-300"
            />
            <button className="bg-red-600 text-white font-bold px-8 py-2 rounded-r-md hover:bg-red-700 transition-colors">
              検索 (Search)
            </button>
          </div>
        </div>
      </header>

      {/* Tacky Banner */}
      <div className="tacky-banner text-black font-black text-center py-3 text-lg sm:text-2xl shadow-md border-y-4 border-black animate-pulse">
        緊急タイムセール開催中！最大90%OFF！ (EMERGENCY TIME SALE! UP TO 90% OFF!)
      </div>

      <main className="max-w-7xl mx-auto px-4 mt-6 flex flex-col md:flex-row gap-6">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white border border-gray-300 p-0 mb-6">
            <h2 className="bg-black text-white font-bold p-3 text-lg">カテゴリー (Categories)</h2>
            <ul className="flex flex-col text-gray-700">
              {[
                { name: 'スマートホン (Smartphones)', img: '/cat_smartphones.png' },
                { name: 'ノートPC (Laptops)', img: '/cat_laptops.png' },
                { name: '香水 (Fragrances)', img: '/cat_fragrances.png' },
                { name: 'スキンケア (Skincare)', img: '/cat_skincare.png' },
                { name: '食品 (Groceries)', img: '/cat_groceries.png' },
                { name: '家具 (Furniture)', img: '/cat_furniture.png' }
              ].map((cat, i) => (
                <li key={i} className="border-b border-gray-200 p-2 hover:bg-gray-100 cursor-pointer flex justify-between items-center group">
                  <div className="flex items-center gap-3">
                    <img src={cat.img} alt={cat.name} className="w-10 h-10 object-cover rounded-md border border-gray-200 shadow-sm" />
                    <span className="font-bold text-sm group-hover:text-red-600 transition-colors">{cat.name}</span>
                  </div>
                  <span className="text-gray-400 text-xs">＞</span>
                </li>
              ))}
            </ul>
          </div>
          <img 
            src="/ad_banner.png" 
            alt="Ad" 
            className="w-full object-cover mb-4 border-2 border-red-600 cursor-pointer hover:opacity-90"
          />
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600 border-solid"></div>
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-end mb-4 border-b-2 border-black pb-2">
                <h2 className="text-2xl font-black text-black">おすすめ商品 (Recommended Items)</h2>
                <span className="text-sm text-gray-500 font-bold">{products.length} items</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((product) => (
                  <div key={product.id} className="bg-white border hover:border-red-500 transition-colors group relative overflow-hidden flex flex-col">
                    {/* Sale Badge */}
                    {product.discountPercentage > 0 && (
                      <div className="absolute top-0 left-0 bg-red-600 text-white font-black px-2 py-1 z-10">
                        {Math.round(product.discountPercentage)}% OFF
                      </div>
                    )}
                    
                    <div className="h-48 w-full bg-gray-100 flex items-center justify-center p-2">
                      <img 
                        src={product.category === 'laptops' ? '/prod_laptop.png' : '/prod_smartphone.png'} 
                        alt={product.title} 
                        className="max-h-full object-contain mix-blend-darken group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => { e.target.src = 'https://placehold.co/150x150?text=Product' }}
                      />
                    </div>
                    
                    <div className="p-3 flex flex-col flex-1">
                      <div className="text-xs text-blue-600 font-bold mb-1">{product.brand}</div>
                      <h3 className="text-sm font-bold text-gray-800 line-clamp-2 leading-tight mb-2 flex-1 group-hover:underline">
                        {product.title}
                      </h3>
                      
                      <div className="mt-auto">
                        <div className="flex items-end gap-2">
                          <span className="text-2xl font-black text-red-600 leading-none">
                            ¥{Math.round(product.price * 150).toLocaleString()}
                          </span>
                          <span className="text-xs text-gray-500 line-through mb-1">
                            ¥{Math.round(product.price * 150 / (1 - product.discountPercentage/100)).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                          <span className="text-yellow-400">★</span> 
                          <span className="font-bold">{product.rating}</span> 
                          ({product.stock} in stock)
                        </div>
                        <button className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded text-sm transition-colors">
                          カートに入れる (Add to Cart)
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProductListing;
