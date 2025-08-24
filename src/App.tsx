import  { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const handleProductSelect = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage('product-detail');
  };

  const handleBackToProducts = () => {
    setSelectedProductId(null);
    setCurrentPage('products');
  };
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'products':
        return <Products onProductSelect={handleProductSelect} />;
      case 'product-detail':
        return selectedProductId ? (
          <ProductDetail 
            productId={selectedProductId}
            onBack={handleBackToProducts}
            onProductSelect={handleProductSelect}
          />
        ) : <Products onProductSelect={handleProductSelect} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderCurrentPage()}
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Easy Way</h3>
              <p className="text-gray-300">
                Votre destination en ligne pour tout l'équipement informatique. Simple, rapide, sans tracas.
                Découvrez tout le matériel nécessaire pour votre PC, que vous soyez gamer, professionnel ou passionné de technologie.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <button 
                    onClick={() => setCurrentPage('home')}
                    className="hover:text-white transition-colors"
                  >
                    Accueil
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setCurrentPage('products')}
                    className="hover:text-white transition-colors"
                  >
                    Produits
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setCurrentPage('about')}
                    className="hover:text-white transition-colors"
                  >
                    À propos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setCurrentPage('contact')}
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Guide des tailles</li>
                <li>Retours & Échanges</li>
                <li>Livraison</li>
                <li>FAQ</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="text-gray-300 space-y-2">
                <p>+33 1 23 45 67 89</p>
                <p>contact@styleshop.fr</p>
                <a
                  href="https://wa.me/33123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Bit. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;