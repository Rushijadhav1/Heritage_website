import React from 'react';
import { Link } from 'react-router-dom';
import {
  Crown,
  Mountain,
  Landmark,
  Compass,
  ArrowRight,
} from 'lucide-react';

const heroSliderImages = [
  'https://i.pinimg.com/1200x/52/85/9b/52859b4f3dc06bbfeb6183951cd8bfab.jpg',
  'https://i.pinimg.com/736x/b2/75/cc/b275cc4633c91acce83b8947c92ea723.jpg',
  'https://i.pinimg.com/1200x/32/59/b6/3259b65bf809cfa97ff356ed81e0b553.jpg',
  'https://i.pinimg.com/736x/7e/bc/e3/7ebce3de46902e27a2337444bee9eef5.jpg',
];

const iconicDestinations = [
  {
    title: 'Historic Forts',
    image:
      'https://i.pinimg.com/1200x/52/85/9b/52859b4f3dc06bbfeb6183951cd8bfab.jpg',
    desc: 'Explore the mighty forts of the Maratha Empire.',
    category: 'Fort',
  },
  {
    title: 'Ancient Caves',
    image:
      'https://i.pinimg.com/1200x/21/b5/8f/21b58f1311a5a2f005acafefc2518455.jpg',
    desc: 'Witness centuries of Buddhist artistry and culture.',
    category: 'Cave',
  },
  {
    title: 'Sacred Temples',
    image:
      'https://i.pinimg.com/1200x/6c/e1/b1/6ce1b1bb873c2dba7ed6bd20730bd352.jpg',
    desc: 'Discover spiritual heritage and sacred architecture.',
    category: 'Temple',
  },
  {
    title: 'Royal Palaces',
    image:
      'https://i.pinimg.com/1200x/e3/b0/f5/e3b0f5a5c3b1c00b558e8ebd3a8d3d74.jpg',
    desc: 'Relive the royal elegance of Maharashtra.',
    category: 'Palace',
  },
];

const Home: React.FC = () => {
  return (
    <div className="bg-[#f8f5ef] overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Background Slider */}
        <div className="absolute inset-0 overflow-hidden">

          <div className="flex gap-7 hero-slide-track opacity-60">
            {[...heroSliderImages, ...heroSliderImages].map((src, i) => (
              <div
                key={i}
                className="w-80 h-screen flex-shrink-0"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Gradient */}
          <div className="absolute "></div>
        </div>

        {/* Hero Content */}
        <div className="relative  text-center px-10 max-w-8xl">

          <div className="flex items-center justify-center gap-3 mb-8">

            <span className="uppercase tracking-[9px] text-amber-300 font-semibold text-lg">
              The Land of Warriors
            </span>
          </div>

          <h1
            className="text-6xl md:text-8xl leading-[0.95] text-white mb-8"
            style={{ fontFamily: "'Prata', serif" }}
          >
            Maharashtra
            <br />
            Heritage
          </h1>


          <div className="flex flex-col sm:flex-row gap-5 justify-center">

            <Link
              to="/collections"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              Explore Heritage
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/about"
              className="px-8 py-4 rounded-2xl border border-white/30 backdrop-blur-md bg-white/10 text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>

       
      </section>

      {/* STORY SECTION */}
      <section className="py-32 px-[8%] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        <div className="relative group">

          <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-r from-amber-500 to-yellow-700 opacity-20 blur-2xl"></div>

          <div className="relative overflow-hidden rounded-[40px] ">

            <img
              src="https://i.pinimg.com/736x/2e/09/ab/2e09abdf30dcfc8353315c1a56c20003.jpg"
              alt=""
              className="w-full h-[550px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        <div>

          <p className="uppercase tracking-[4px] text-primary text-sm font-semibold mb-5">
            A Timeless Legacy
          </p>

          <h2
            className="text-5xl text-charcoal leading-[1.2] mb-8"
            style={{ fontFamily: "'Prata', serif" }}
          >
            A Story Carved
            <span className="text-primary italic"> In Stone</span>
          </h2>

          <p className="text-gray-700 leading-9 mb-6 text-lg">
            Maharashtra’s history stretches across centuries of bravery,
            spirituality, architecture, and cultural brilliance.
          </p>

          <p className="text-gray-600 leading-8 mb-10">
            From Ajanta & Ellora to the mighty forts of Shivaji Maharaj,
            every monument reflects the courage and vision that shaped India.
          </p>

          <Link
            to="/about"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold shadow-xl hover:scale-105 transition-all duration-300"
          >
            Discover History
          </Link>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="py-32 px-[8%]">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-primary text-sm font-semibold mb-4">
            Discover
          </p>

          <h2
            className="text-5xl text-charcoal"
            style={{ fontFamily: "'Prata', serif" }}
          >
            Iconic Destinations
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10">

          {iconicDestinations.map((dest) => (

            <div
              key={dest.title}
              className="group bg-white/70 backdrop-blur-xl rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-white/50"
            >

              <div className="relative overflow-hidden h-80">

                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-[2px]">
                  {dest.category}
                </div>
              </div>

              <div className="p-8">

                <h3
                  className="text-2xl text-charcoal mb-4"
                  style={{ fontFamily: "'Prata', serif" }}
                >
                  {dest.title}
                </h3>

                <p className="text-gray-600 leading-7 mb-8">
                  {dest.desc}
                </p>

                <Link
                  to={`/collections?category=${dest.category}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
                >
                  Explore
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;