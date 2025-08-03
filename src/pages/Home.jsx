import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const { cart, setCart } = useOutletContext();

  useEffect(() => {
    // Fetch all products
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then(setAllProducts);

    // Fetch categories
    fetch('https://fakestoreapi.com/products/categories')
      .then((res) => res.json())
      .then((cats) => setCategories(['all', ...cats])); // add "all" category
  }, []);

  // Filtered product list
  const filteredProducts =
    activeCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Produkte</h2>

      <div className="mb-6">
        <p className="font-medium mb-2">Kategorien:</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded border text-sm capitalize transition ${
                activeCategory === cat
                  ? 'bg-red-600 text-white border-orange-600'
                  : 'bg-white text-gray-700 border-gray-400 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
