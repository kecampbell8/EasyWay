import React from 'react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';

interface HomeProps {
  onPageChange: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  const features = [
    {
      icon: Star,
      title: 'Qualité Premium',
      description: 'Produits sélectionnés avec soin pour leur qualité exceptionnelle'
    },
    {
      icon: Shield,
      title: 'Satisfaction Garantie',
      description: 'Garantie de satisfaction ou remboursement dans un bref délai'
    },
    {
      icon: Truck,
      title: 'Livraison Rapide',
      description: "Profitez de notre livraison express, garantie entre 24 et 48 heures maximum, partout en Côte d'Ivoire"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-700">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: 'url()' }}
        ></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Easy Way
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Votre boutique en ligne dédiée à l'informatique, simple, rapide et sans prise de tête. 
            Trouvez tout le matériel dont vous avez besoin pour équiper votre PC, 
            que vous soyez un gamer, un professionnel ou un passionné de technologie.
          </p>
          <button
            onClick={() => onPageChange('products')}
            className="inline-flex items-center px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-semibold text-lg"
          >
            Voir nos produits
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir Easy Way ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous nous engageons à vous offrir la meilleure expérience d'achat 
              avec des produits de qualité et un service client exceptionnel
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à découvrir nos produits ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Explorez notre catalogue et trouvez le produit parfait pour vous
          </p>
          <button
            onClick={() => onPageChange('products')}
            className="inline-flex items-center px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-semibold text-lg"
          >
            Explorer maintenant
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;