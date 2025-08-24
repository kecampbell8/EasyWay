import React from 'react';
import { Heart, Users, Award, Globe } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Nous sommes passionnés par la mode et la qualité, et cela se reflète dans chaque produit que nous proposons.'
    },
    {
      icon: Users,
      title: 'Communauté',
      description: 'Nous construisons une communauté de clients fidèles qui partagent nos valeurs de style et de qualité.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous nous efforçons d\'atteindre l\'excellence dans tout ce que nous faisons, du choix des produits au service client.'
    },
    {
      icon: Globe,
      title: 'Durabilité',
      description: 'Nous nous engageons pour un avenir durable en sélectionnant des produits respectueux de l\'environnement.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            À propos de Easy Way
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Découvrez l'histoire et les valeurs qui font de Easy Way une marque unique 
            dans l'univers de la mode et du lifestyle.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Histoire</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Easy Way a vu le jour en 2020 avec une vision simple mais ambitieuse : 
                  rendre la mode de qualité accessible à tous. Nos fondateurs, passionnés 
                  de style et de qualité, ont voulu créer une expérience d'achat unique.
                </p>
                <p>
                  Depuis nos débuts, nous avons soigneusement sélectionné chaque produit 
                  de notre catalogue en privilégiant la qualité, le style et la durabilité. 
                  Notre équipe parcourt le monde pour dénicher les meilleures pièces.
                </p>
                <p>
                  Aujourd'hui, Easy Way est reconnu pour son expertise et son service 
                  client exceptionnel. Nous continuons d'innover pour offrir à nos clients 
                  une expérience d'achat moderne et personnalisée.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/974911/pexels-photo-974911.jpeg"
                alt="Notre équipe"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les valeurs qui nous guident au quotidien et qui font la différence StyleShop.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mb-4">
                    <IconComponent className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rencontrez les personnes passionnées qui rendent StyleShop possible.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Marie Dubois',
                role: 'Fondatrice & CEO',
                image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
                description: 'Passionnée de mode depuis toujours, Marie guide la vision de StyleShop.'
              },
              {
                name: 'Thomas Martin',
                role: 'Directeur Artistique',
                image: 'https://images.pexels.com/photos/846741/pexels-photo-846741.jpeg',
                description: 'Thomas supervise la sélection et la présentation de nos produits.'
              },
              {
                name: 'Sophie Laurent',
                role: 'Responsable Client',
                image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
                description: 'Sophie s\'assure que chaque client vit une expérience exceptionnelle.'
              }
            ].map((member, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-lg shadow-md">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;