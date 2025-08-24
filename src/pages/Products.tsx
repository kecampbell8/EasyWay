import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Cpu, HardDrive, Mouse, Wrench, Filter } from 'lucide-react';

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

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  image: string;
  description: string;
}

interface ProductsProps {
  onProductSelect: (productId: number) => void;
}

const Products: React.FC<ProductsProps> = ({ onProductSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories: Category[] = [
    {
      id: 'composants-pc',
      name: 'Composants PC',
      icon: Cpu,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
      description: 'Cartes mères, processeurs, RAM et plus'
    },
    {
      id: 'stockage',
      name: 'Stockage de données',
      icon: HardDrive,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Disques durs, SSD, clés USB'
    },
    {
      id: 'peripheriques',
      name: 'Périphériques',
      icon: Mouse,
      image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
      description: 'Souris, claviers, écrans'
    },
    {
      id: 'accessoires',
      name: 'Accessoires et Outils',
      icon: Wrench,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
      description: 'Tapis de souris, câbles, outils'
    }
  ];

  const products: Product[] = [
    // Composants PC
    {
      id: 1,
      name: 'Carte Mère ASUS ROG Strix B550-F',
      price: 189,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
      description: 'Carte mère gaming AMD B550 avec WiFi 6 et support PCIe 4.0',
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

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const getProductCountByCategory = (categoryId: string) => {
    return products.filter(product => product.category === categoryId).length;
  };
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nos Produits</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre sélection de composants PC, périphériques et accessoires 
            de haute qualité pour tous vos besoins informatiques.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Catégories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const productCount = getProductCountByCategory(category.id);
              return (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group ${
                    selectedCategory === category.id ? 'ring-4 ring-blue-500' : ''
                  }`}
                >
                  <div className="relative h-48">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                      <IconComponent className="h-12 w-12 mb-3" />
                      <h3 className="text-lg font-bold text-center mb-2">{category.name}</h3>
                      <p className="text-sm text-center opacity-90 mb-2">{category.description}</p>
                      <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                        {productCount} produits
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between mb-8 bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <Filter className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-700">Filtrer par catégorie :</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous ({products.length})
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({getProductCountByCategory(category.id)})
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'all' 
                ? `Tous nos produits (${filteredProducts.length})` 
                : `${categories.find(cat => cat.id === selectedCategory)?.name} (${filteredProducts.length})`
              }
            </h2>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={(product) => onProductSelect(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Aucun produit trouvé
              </h3>
              <p className="text-gray-500">
                Essayez de sélectionner une autre catégorie
              </p>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="text-center mt-16 bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Besoin d'aide pour choisir ?
          </h3>
          <p className="text-lg text-gray-600 mb-6">
            Notre équipe d'experts est là pour vous conseiller et vous aider à trouver 
            les produits parfaits pour vos besoins.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/33123456789?text=Bonjour, j'aimerais obtenir des conseils pour choisir mes composants PC."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Conseil personnalisé via WhatsApp
            </a>
            <a
              href="https://wa.me/33123456789?text=Bonjour, j'aimerais un devis pour plusieurs produits."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Demander un devis maintenant
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;