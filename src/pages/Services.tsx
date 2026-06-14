import React, { useState } from 'react';
import {
  Map,
  Headphones,
  Hotel,
  Trees,
  ScrollText,
  Crown,
} from 'lucide-react';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  short: string;
  details: string;
  category: string;
}

const services: ServiceItem[] = [
  {
    icon: <Map size={34} />,
    title: 'Guided Heritage Tours',
    short: 'Explore historic forts and temples with expert guides.',
    details:
      'Our professional guides provide detailed historical knowledge, local stories, and cultural insights to make your journey educational and memorable.',
    category: 'Popular',
  },
  {
    icon: <Headphones size={34} />,
    title: 'Virtual 360° Tours',
    short: 'Experience heritage from your home.',
    details:
      'Enjoy immersive 360-degree virtual tours of Maharashtra heritage sites with interactive storytelling and high-quality visuals.',
    category: 'Digital',
  },
  {
    icon: <Hotel size={34} />,
    title: 'Travel & Stay Assistance',
    short: 'We help plan your perfect trip.',
    details:
      'We assist with hotel booking, transport arrangements, and personalized travel planning.',
    category: 'Premium',
  },
  {
    icon: <Trees size={34} />,
    title: 'Eco-Heritage Walk',
    short: 'Explore nature & history together.',
    details:
      'Guided eco-friendly tours explaining the connection between forts, forests, and sustainable architecture.',
    category: 'Eco',
  },
  {
    icon: <Map size={34} />,
    title: 'Treasure Hunt at Heritage Sites',
    short: 'Fun adventure learning for students & groups.',
    details:
      'Interactive clue-based treasure hunt designed around historical facts and monuments.',
    category: 'Adventure',
  },
  {
    icon: <ScrollText size={34} />,
    title: 'Storytelling Bonfire Sessions',
    short: 'History told in a magical way.',
    details:
      'Evening heritage storytelling sessions with traditional music and folk tales.',
    category: 'Cultural',
  },
  {
    icon: <Crown size={34} />,
    title: 'Maratha Warrior Experience',
    short: 'Live the era of Chhatrapati Shivaji Maharaj.',
    details:
      'Wear traditional attire and experience immersive Maratha warrior culture.',
    category: 'Royal',
  },
  {
    icon: <Headphones size={34} />,
    title: 'Audio Guide Experience',
    short: 'Self-guided tours with professional narration.',
    details:
      'Explore heritage sites at your own pace with multilingual narration.',
    category: 'Smart Tour',
  },
];

const Services: React.FC = () => {
  const [modal, setModal] = useState<ServiceItem | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f5ef] to-[#efe7da]">

      {/* HERO */}
      <section className="pt-36 pb-20 px-6 text-center relative overflow-hidden">

        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/old-map.png')]"></div>

        <h1
          className="text-5xl md:text-6xl text-primary font-bold mb-5 tracking-wide"
          style={{ fontFamily: "'Prata', serif" }}
        >
          Heritage Experiences
        </h1>

        <p className="max-w-2xl mx-auto text-gray-700 text-lg leading-8">
          Discover Maharashtra through immersive tours, royal experiences,
          storytelling sessions, and unforgettable cultural journeys.
        </p>
      </section>

      {/* SERVICES GRID */}
      <section className="px-[8%] pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

        {services.map((service) => (

          <div
            key={service.title}
            className="group bg-white/80 backdrop-blur-md rounded-3xl p-7 shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 flex flex-col justify-between"
          >

            {/* Category */}
            <div className="flex justify-between items-start mb-5">

              <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-semibold">
                {service.category}
              </span>
            </div>

            {/* Content */}
            <div>

              <h3 className="text-charcoal font-bold text-xl mb-3 leading-8">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm leading-7 mb-6">
                {service.short}
              </p>
            </div>

            {/* Button */}
            <button
              onClick={() => setModal(service)}
              className="mt-auto py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-md"
            >
              Explore Experience
            </button>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="mx-[8%] mb-24 rounded-[40px] bg-gradient-to-r from-[#1f1f1f] to-[#3a2f1d] text-white text-center py-20 px-8 shadow-2xl">

        <h2
          className="text-4xl mb-5"
          style={{ fontFamily: "'Prata', serif" }}
        >
          Ready for a Royal Journey?
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-10 leading-8">
          Book your unforgettable Maharashtra heritage experience and immerse
          yourself in history, culture, and adventure.
        </p>

        <a href="/contact">
          <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-bold hover:scale-105 transition-all duration-300 shadow-lg">
            Contact Us
          </button>
        </a>
      </section>

      {/* MODAL */}
      {modal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-5"
          onClick={() => setModal(null)}
        >

          <div
            className="bg-white w-full max-w-lg rounded-3xl p-8 relative shadow-2xl border border-amber-100 animate-[fadeIn_.3s_ease]"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="absolute top-4 right-5 text-3xl text-primary hover:rotate-90 transition-transform duration-300"
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <div className="text-primary mb-5">
              {modal.icon}
            </div>

            <h2
              className="text-3xl font-bold text-charcoal mb-5"
              style={{ fontFamily: "'Prata', serif" }}
            >
              {modal.title}
            </h2>

            <p className="text-gray-600 leading-8 text-[15px]">
              {modal.details}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;