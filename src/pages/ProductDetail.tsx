import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ShoppingCart, Star, Shield, Truck, Info } from 'lucide-react';
import ProductCard from '../components/ProductCard';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  images?: string[];
  specifications?: { [key: string]: string };
  features?: string[];
  rating?: number;
  reviews?: number;
}

interface ProductDetailProps {
  productId: number;
  onBack: () => void;
  onProductSelect: (productId: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId, onBack, onProductSelect }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Données des produits (même structure que dans Products.tsx)
  const products: Product[] = [
    // Composants PC
    {
      id: 1,
      name: 'Carte Mère ASUS ROG Strix B550-F',
      price: 189,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
      description: 'Carte mère gaming AMD B550 avec WiFi 6 et support PCIe 4.0. Conçue pour les processeurs AMD Ryzen de dernière génération, cette carte mère offre des performances exceptionnelles pour le gaming et la création de contenu. Elle intègre les dernières technologies comme le WiFi 6 pour une connectivité ultra-rapide et le PCIe 4.0 pour supporter les cartes graphiques et SSD les plus récents.',
      category: 'composants-pc',
      images: [
        'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
        'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg',
        'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg'
      ],
      specifications: {
        'Socket': 'AMD AM4',
        'Chipset': 'AMD B550',
        'Mémoire': 'DDR4-4400 (Max 128GB)',
        'Slots PCIe': '2x PCIe 4.0 x16, 1x PCIe 3.0 x16',
        'Connecteurs SATA': '6x SATA 6Gb/s',
        'WiFi': 'WiFi 6 (802.11ax)',
        'Ethernet': 'Gigabit LAN'
      },
      features: [
        'Support processeurs AMD Ryzen série 5000',
        'WiFi 6 intégré pour une connectivité ultra-rapide',
        'PCIe 4.0 pour les dernières cartes graphiques',
        'Éclairage RGB Aura Sync',
        'Refroidissement optimisé avec dissipateurs'
      ],
      rating: 4.5,
      reviews: 127
    },
    {
      id: 2,
      name: 'RAM Corsair Vengeance 32GB DDR4',
      price: 149,
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg',
      description: 'Mémoire DDR4 3200MHz, kit de 2x16GB pour performances optimales',
      category: 'composants-pc',
      images: [
        'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg',
        'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
        'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg'
      ],
      specifications: {
        'Capacité': '32GB (2x16GB)',
        'Type': 'DDR4',
        'Fréquence': '3200MHz',
        'Latence': 'CL16',
        'Voltage': '1.35V',
        'Profil': 'XMP 2.0'
      },
      features: [
        'Kit optimisé pour gaming et création de contenu',
        'Dissipateur thermique en aluminium',
        'Compatible avec les processeurs Intel et AMD',
        'Profil XMP pour overclocking facile',
        'Garantie à vie limitée'
      ],
      rating: 4.7,
      reviews: 89
    },
    {
      id: 3,
      name: 'Processeur AMD Ryzen 7 5800X',
      price: 299,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
      description: 'CPU 8 cœurs/16 threads, 3.8GHz base, parfait pour gaming et création',
      category: 'composants-pc'
    },
    {
      id: 4,
      name: 'Carte Graphique RTX 4060 Ti',
      price: 449,
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg',
      description: 'GPU NVIDIA RTX 4060 Ti 16GB, ray tracing et DLSS 3',
      category: 'composants-pc'
    },

    // Stockage
    {
      id: 5,
      name: 'SSD Samsung 980 PRO 1TB',
      price: 89,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'SSD NVMe M.2 ultra-rapide, 7000 MB/s en lecture',
      category: 'stockage',
      images: [
        'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
        'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
        'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg'
      ],
      specifications: {
        'Capacité': '1TB',
        'Interface': 'NVMe M.2 2280',
        'Lecture séquentielle': 'Jusqu\'à 7000 MB/s',
        'Écriture séquentielle': 'Jusqu\'à 5000 MB/s',
        'NAND': 'V-NAND 3-bit MLC',
        'Contrôleur': 'Samsung Elpis',
        'Garantie': '5 ans'
      },
      features: [
        'Performances PCIe 4.0 de nouvelle génération',
        'Technologie V-NAND Samsung',
        'Logiciel Samsung Magician inclus',
        'Chiffrement matériel AES 256-bit',
        'Optimisé pour gaming et création'
      ],
      rating: 4.8,
      reviews: 203
    },
    {
      id: 6,
      name: 'Disque Dur Externe Seagate 4TB',
      price: 119,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Stockage portable USB 3.0, sauvegarde automatique incluse',
      category: 'stockage'
    },
    {
      id: 7,
      name: 'Clé USB SanDisk 128GB',
      price: 25,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Clé USB 3.1 ultra-compacte et rapide',
      category: 'stockage'
    },
    {
      id: 8,
      name: 'SSD Externe Samsung T7 2TB',
      price: 199,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'SSD portable ultra-rapide, USB-C, jusqu\'à 1050 MB/s',
      category: 'stockage'
    },

    // Périphériques
    {
      id: 9,
      name: 'Souris Gaming Logitech G Pro X',
      price: 79,
      image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
      description: 'Souris gaming sans fil, capteur HERO 25K, 60h d\'autonomie',
      category: 'peripheriques',
      images: [
        'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
        'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
        'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg'
      ],
      specifications: {
        'Capteur': 'HERO 25K',
        'DPI': '100-25600 DPI',
        'Connectivité': 'Sans fil 2.4GHz + Bluetooth',
        'Autonomie': 'Jusqu\'à 60h',
        'Poids': '63g',
        'Boutons': '5 boutons programmables',
        'Compatibilité': 'Windows, macOS'
      },
      features: [
        'Capteur HERO 25K ultra-précis',
        'Double connectivité sans fil',
        'Autonomie exceptionnelle de 60h',
        'Design ambidextre léger',
        'Logiciel Logitech G HUB'
      ],
      rating: 4.6,
      reviews: 156
    },
    {
      id: 10,
      name: 'Clavier Mécanique Corsair K95',
      price: 159,
      image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
      description: 'Clavier gaming RGB, switches Cherry MX, touches macro',
      category: 'peripheriques'
    },
    {
      id: 11,
      name: 'Écran Gaming ASUS 27" 144Hz',
      price: 329,
      image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
      description: 'Moniteur QHD IPS 144Hz, G-Sync compatible, 1ms',
      category: 'peripheriques'
    },
    {
      id: 12,
      name: 'Casque Audio SteelSeries Arctis 7',
      price: 149,
      image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
      description: 'Casque gaming sans fil, son surround 7.1, micro rétractable',
      category: 'peripheriques'
    },

    // Accessoires
    {
      id: 13,
      name: 'Tapis de Souris XXL RGB',
      price: 35,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Tapis de souris gaming 80x30cm avec éclairage RGB',
      category: 'accessoires'
    },
    {
      id: 14,
      name: 'Hub USB-C 7-en-1',
      price: 49,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Hub multiport avec HDMI 4K, USB 3.0, lecteur SD',
      category: 'accessoires'
    },
    {
      id: 15,
      name: 'Support d\'Écran Ajustable',
      price: 89,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Bras articulé pour écran 13-32", rotation 360°',
      category: 'accessoires'
    },
    {
      id: 16,
      name: 'Kit de Nettoyage PC',
      price: 19,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Kit complet : bombe à air, lingettes, pinceaux',
      category: 'accessoires'
    }
  ];

  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h2>
          <button
            onClick={onBack}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux produits
          </button>
        </div>
      </div>
    );
  }

  // Images par défaut si pas d'images spécifiques
  const productImages = product.images || [product.image, product.image, product.image];

  // Produits similaires de la même catégorie
  const similarProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const handleWhatsAppPurchase = () => {
    const message = `Bonjour, je suis intéressé(e) par le produit : ${product.name} - ${product.price}€. 

${product.specifications ? 'Caractéristiques qui m\'intéressent :\n' + Object.entries(product.specifications).map(([key, value]) => `• ${key}: ${value}`).join('\n') + '\n\n' : ''}Pourriez-vous me donner plus d'informations sur la disponibilité et les modalités d'achat ?`;
    
    const whatsappUrl = `https://wa.me/33123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Reset image index when product changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [productId]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec bouton retour */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Retour aux produits
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Section Images - Gauche */}
          <div className="space-y-4">
            {/* Image principale */}
            <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-96 lg:h-[500px]">
                <img
                  src={productImages[currentImageIndex]}
                  alt={`${product.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation des images */}
                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full shadow-lg transition-all duration-200"
                    >
                      <ChevronLeft className="h-6 w-6 text-gray-800" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full shadow-lg transition-all duration-200"
                    >
                      <ChevronRight className="h-6 w-6 text-gray-800" />
                    </button>
                  </>
                )}

                {/* Indicateurs d'images */}
                {productImages.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {productImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-200 ${
                          index === currentImageIndex
                            ? 'bg-blue-600 scale-110'
                            : 'bg-white bg-opacity-60 hover:bg-opacity-80'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Miniatures */}
            {productImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'border-blue-500 scale-105'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Miniature ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Section Détails - Droite */}
          <div className="space-y-6">
            {/* En-tête produit */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  {product.category}
                </span>
                {product.rating && (
                  <div className="flex items-center">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating!)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      ({product.reviews || 0} avis)
                    </span>
                  </div>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  {product.price}€
                </span>
                <span className="ml-3 text-gray-500 line-through text-xl">
                  {Math.round(product.price * 1.2)}€
                </span>
                <span className="ml-3 px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded">
                  -17%
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Caractéristiques */}
            {product.specifications && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Caractéristiques techniques</h3>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="grid grid-cols-1 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                        <span className="font-medium text-gray-700">{key}</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Points forts */}
            {product.features && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Points forts</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Garanties */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                <Shield className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <div className="font-medium text-blue-900">Garantie</div>
                  <div className="text-blue-700 text-sm">2 ans</div>
                </div>
              </div>
              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <Truck className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <div className="font-medium text-green-900">Livraison</div>
                  <div className="text-green-700 text-sm">24-48h</div>
                </div>
              </div>
              <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                <Info className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <div className="font-medium text-purple-900">Support</div>
                  <div className="text-purple-700 text-sm">7j/7</div>
                </div>
              </div>
            </div>

            {/* Bouton d'achat */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <button
                onClick={handleWhatsAppPurchase}
                className="w-full flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <ShoppingCart className="h-6 w-6 mr-3" />
                Acheter via WhatsApp
              </button>
              <p className="text-center text-sm text-gray-500 mt-4">
                Livraison gratuite • Paiement sécurisé • Garantie 2 ans
              </p>
            </div>
          </div>
        </div>

        {/* Section Produits Similaires */}
        {similarProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Produits similaires
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((similarProduct) => (
                <ProductCard 
                  key={similarProduct.id} 
                  product={similarProduct}
                  onViewDetails={(product) => onProductSelect(product.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;