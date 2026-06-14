import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { artifacts } from '../data/artifacts';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Landmark,
  ArrowRight,
} from 'lucide-react';

const categories = [
  'All',
  'Fort',
  'Cave',
  'Temple',
  'Museum',
  'Palace',
  'Monument',
  'Hill',
  'Lake',
  'Heritage',
];

const districts = [
  'All',
  ...Array.from(new Set(artifacts.map((a) => a.district))).sort(),
];

const Collections: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDistrict, setSelectedDistrict] = useState('All');

  const filtered = useMemo(() => {

    return artifacts.filter((a) => {

      const matchSearch =
        a.title.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === 'All' ||
        a.category === selectedCategory;

      const matchDistrict =
        selectedDistrict === 'All' ||
        a.district === selectedDistrict;

      return matchSearch && matchCategory && matchDistrict;
    });

  }, [search, selectedCategory, selectedDistrict]);

  return (

    <div className="min-h-screen bg-[#f8f5ef] overflow-hidden">

      {/* HERO */}
      <section className="relative pt-40 pb-24 px-[8%] text-center overflow-hidden">

        {/* Background texture */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/old-map.png')]"></div>

        <div className="relative z-10">

          <p className="uppercase tracking-[5px] text-primary text-sm font-semibold mb-5">
            Discover Maharashtra
          </p>

          <h1
            className="text-5xl md:text-7xl text-charcoal mb-6"
            style={{ fontFamily: "'Prata', serif" }}
          >
            Heritage Collections
          </h1>

          <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-9">
            Explore the timeless forts, sacred temples,
            ancient caves, royal palaces, and cultural
            treasures of Maharashtra.
          </p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="px-[8%] pb-20">

        <div className="bg-white/70 backdrop-blur-xl rounded-[35px] shadow-xl border border-white/40 p-8 max-w-6xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Search */}
            <div className="relative">

              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />

              <input
                type="text"
                placeholder="Search heritage sites..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-14 pr-5 py-4 rounded-2xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
              />
            </div>

            {/* Category */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-5 py-4 rounded-2xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            >

              {categories.map((c) => (

                <option key={c} value={c}>
                  {c === 'All'
                    ? 'All Categories'
                    : `${c}s`}
                </option>
              ))}
            </select>

            {/* District */}
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="px-5 py-4 rounded-2xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            >

              {districts.map((d) => (

                <option key={d} value={d}>
                  {d === 'All'
                    ? 'All Districts'
                    : d}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="px-[8%] mb-10">

        <div className="flex items-center justify-between">

          <div>

            <p className="uppercase tracking-[3px] text-primary text-sm font-semibold mb-2">
              Collections
            </p>

            <h2
              className="text-3xl text-charcoal"
              style={{ fontFamily: "'Prata', serif" }}
            >
              {filtered.length} Heritage Sites Found
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3 text-gray-500">

            <Landmark size={20} />

            <span className="text-sm uppercase tracking-[2px]">
              Maharashtra Tourism
            </span>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="px-[8%] pb-32">

        {filtered.length === 0 ? (

          <div className="text-center py-32">

            <h3
              className="text-4xl text-charcoal mb-4"
              style={{ fontFamily: "'Prata', serif" }}
            >
              No Results Found
            </h3>

            <p className="text-gray-500">
              Try searching another category or district.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10">

            {filtered.map((artifact) => (

              <div
                key={artifact.id}
                onClick={() =>
                  navigate(`/collections/${artifact.slug}`)
                }
                className="group relative bg-white/70 backdrop-blur-xl rounded-[32px] overflow-hidden border border-white/50 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
              >

                {/* IMAGE */}
                <div className="relative h-80 overflow-hidden">

                  <img
                    src={artifact.image}
                    alt={artifact.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>

                  {/* Category Badge */}
                  <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-[2px] border border-white/20">
                    {artifact.category}
                  </div>

                  {/* Hover Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">

                    <button className="px-6 py-3 rounded-2xl bg-white text-charcoal font-semibold shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2">

                      View Details

                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-7">

                  <div className="flex items-center gap-2 text-primary text-sm uppercase tracking-[2px] mb-4">

                    <MapPin size={16} />

                    <span>{artifact.district}</span>
                  </div>

                  <h3
                    className="text-2xl text-charcoal leading-[1.3] mb-4"
                    style={{ fontFamily: "'Prata', serif" }}
                  >
                    {artifact.title}
                  </h3>

                  <p className="text-gray-600 leading-7 text-sm mb-8">

                    Explore the rich history, architecture,
                    and cultural legacy of this iconic
                    Maharashtra heritage destination.
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">



                    <button className="text-primary font-semibold flex items-center gap-2 hover:gap-4 transition-all duration-300">

                      Explore

                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-[8%] mb-24 rounded-[40px] bg-gradient-to-r from-[#1f1f1f] to-[#3a2f1d] text-white text-center py-24 px-8 shadow-2xl">

        <h2
          className="text-5xl mb-6"
          style={{ fontFamily: "'Prata', serif" }}
        >
          Begin Your Heritage Journey
        </h2>

        <p className="max-w-2xl mx-auto text-gray-300 leading-8 mb-10">
          Experience the stories, architecture, bravery,
          and culture that shaped Maharashtra through
          unforgettable heritage destinations.
        </p>

        <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold shadow-xl hover:scale-105 transition-all duration-300">

          Explore More
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-10 text-center text-gray-500 text-sm">

        <p>
          © 2026 Maharashtra Heritage.
          Crafted with culture, history & pride.
        </p>
      </footer>
    </div>
  );
};

export default Collections;