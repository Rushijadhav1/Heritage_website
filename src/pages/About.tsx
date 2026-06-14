import React from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark,
  Globe,
  BookOpen,
  Shield,
  Crown,
  Mountain,
} from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-[#f8f5ef] overflow-hidden">

      {/* HERO SECTION */}
      <section className="min-h-screen pt-32 px-[8%] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative">

        {/* Background texture */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/old-map.png')]"></div>

        {/* Left Image */}
        <div className="relative group">

          <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-r from-amber-500 to-yellow-700 blur-2xl opacity-20 group-hover:opacity-40 transition duration-500"></div>

          <div className="relative h-[650px] overflow-hidden rounded-[40px] shadow-2xl border border-white/40">

            <img
              src="https://i.pinimg.com/736x/2e/09/ab/2e09abdf30dcfc8353315c1a56c20003.jpg"
              alt="Maharashtra Heritage"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </div>

        {/* Right Content */}
        <div className="relative z-10">

          <p className="uppercase tracking-[4px] text-primary text-sm font-semibold mb-5">
            Discover Maharashtra
          </p>

          <h1
            className="text-5xl md:text-6xl text-charcoal leading-[1.2] mb-8"
            style={{ fontFamily: "'Prata', serif" }}
          >
            Preserving the Soul of
            <span className="text-primary italic"> Maharashtra</span>
          </h1>

          <p className="text-gray-700 text-lg leading-9 mb-6">
            Maharashtra stands among India’s greatest cultural treasures —
            home to majestic forts, sacred temples, ancient caves, and the
            glorious legacy of the Maratha Empire.
          </p>

          <p className="text-gray-600 leading-8 mb-6">
            From the mighty Sahyadri mountains to the artistic wonders of
            Ajanta & Ellora, every monument carries centuries of courage,
            devotion, and heritage.
          </p>

          <p className="text-gray-600 leading-8 mb-10">
            Our mission is to preserve these stories and bring Maharashtra’s
            rich cultural identity closer to the world through immersive
            experiences and digital preservation.
          </p>

          <Link
            to="/collections"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Explore Collections
          </Link>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-32 px-[8%] relative">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-primary text-sm font-semibold mb-4">
            Our Purpose
          </p>

          <h2
            className="text-5xl text-charcoal"
            style={{ fontFamily: "'Prata', serif" }}
          >
            Our Mission
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {[
            {
              icon: <Landmark size={42} />,
              title: 'Preserve Heritage',
              desc: 'Documenting forts, temples, caves, and monuments for future generations.',
            },
            {
              icon: <Globe size={42} />,
              title: 'Spread Awareness',
              desc: 'Connecting people worldwide to Maharashtra’s timeless cultural legacy.',
            },
            {
              icon: <BookOpen size={42} />,
              title: 'Educate & Inspire',
              desc: 'Sharing stories of warriors, saints, artists, and visionaries.',
            },
          ].map((item) => (

            <div
              key={item.title}
              className="bg-white/80 backdrop-blur-md rounded-[30px] p-10 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-white/50"
            >

              <div className="text-primary mb-6">
                {item.icon}
              </div>

              <h3
                className="text-2xl text-charcoal mb-5"
                style={{ fontFamily: "'Prata', serif" }}
              >
                {item.title}
              </h3>

              <p className="text-gray-600 leading-8">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-32 px-[8%] bg-white relative overflow-hidden">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-primary text-sm font-semibold mb-4">
            Timeline
          </p>

          <h2
            className="text-5xl text-charcoal"
            style={{ fontFamily: "'Prata', serif" }}
          >
            A Glorious History
          </h2>
        </div>

        <div className="max-w-5xl mx-auto relative">

          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-amber-200"></div>

          {[
            {
              year: '200 BCE',
              event:
                'Satavahana Dynasty establishes powerful rule, fostering trade and art.',
              icon: <Mountain size={20} />,
            },
            {
              year: '600 CE',
              event:
                'Rashtrakutas rise to power, commissioning grand temples at Ellora.',
              icon: <Landmark size={20} />,
            },
            {
              year: '1000 CE',
              event:
                'Ajanta and Ellora caves reach artistic brilliance.',
              icon: <BookOpen size={20} />,
            },
            {
              year: '1630 CE',
              event:
                'Birth of Chhatrapati Shivaji Maharaj at Shivneri Fort.',
              icon: <Crown size={20} />,
            },
            {
              year: '1674 CE',
              event:
                'Shivaji Maharaj crowned King of the Maratha Empire.',
              icon: <Shield size={20} />,
            },
            {
              year: '1960 CE',
              event:
                'Maharashtra officially formed as a separate Indian state.',
              icon: <Globe size={20} />,
            },
          ].map((item) => (

            <div
              key={item.year}
              className="relative flex gap-8 mb-14"
            >

              {/* Circle */}
              <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-yellow-700 text-white shadow-lg flex-shrink-0">
                {item.icon}
              </div>

              {/* Content */}
              <div className="bg-[#faf7f2] p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 flex-1">

                <div className="text-primary font-bold text-lg mb-3">
                  {item.year}
                </div>

                <p className="text-gray-700 leading-8">
                  {item.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-[8%] text-center bg-gradient-to-r from-[#1f1f1f] to-[#3a2f1d] text-white">

        <h2
          className="text-5xl mb-6"
          style={{ fontFamily: "'Prata', serif" }}
        >
          Experience Maharashtra
        </h2>

        <p className="max-w-2xl mx-auto text-gray-300 leading-8 mb-10">
          Discover centuries of history, culture, architecture, and bravery
          through immersive experiences designed for explorers and heritage lovers.
        </p>

        <Link
          to="/services"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl"
        >
          Explore Services
        </Link>
      </section>
    </div>
  );
};

export default About;