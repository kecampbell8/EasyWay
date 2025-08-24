import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category?: string;
  images?: string[];
  specifications?: { [key: string]: string };
  features?: string[];
  rating?: number;
  reviews?: number;
}

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const handleWhatsAppPurchase = () => {
    const message = `Bonjour, je suis intéressé(e) par le produit : ${product.name} - ${product.price}€. Pourriez-vous me donner plus d'informations ?`;
    const whatsappUrl = `https://wa.me/33123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300"></div>
        
        {/* Bouton Voir plus en overlay */}
        <button
          onClick={() => onViewDetails && onViewDetails(product)}
          className="absolute top-4 right-4 p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
        >
          <Eye className="h-5 w-5 text-gray-700" />
        </button>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-blue-600">{product.price}€</span>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onViewDetails && onViewDetails(product)}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-medium"
          >
            <Eye className="h-4 w-4 mr-2" />
            Voir plus
          </button>
          <button
            onClick={handleWhatsAppPurchase}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 font-medium"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Acheter
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;