import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
const Footer: React.FC = () => {

  return (

    <footer className="relative bg-[#111111] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">

        <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-700/10 rounded-full blur-3xl"></div>

      </div>



      {/* MAIN FOOTER */}
      <section className="relative z-10 px-[8%] py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* BRAND */}
          <div>

            <h3
              className="text-3xl mb-6"
              style={{ fontFamily: "'Prata', serif" }}
            >
              Maharashtra Heritage
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              Preserving the architectural wonders,
              cultural richness, and timeless stories
              of Maharashtra for future generations.
            </p>

            {/* SOCIALS */}
            <div className="flex gap-4">

              {[
                {
                  icon: <FaInstagram size={18} />,
                },
                {
                  icon: <FaFacebookF size={18} />,
                },
                {
                  icon: <FaTwitter size={18} />,
                },
                {
                  icon: <FaYoutube size={18} />,
                },
              ].map((social, index) => (

                <a
                  key={index}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-700 hover:scale-110 transition-all duration-300"
                >

                  {social.icon}

                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>

            <h4 className="text-xl mb-8 font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-5">

              {[
                'Home',
                'About',
                'Collections',
                'Services',
                'Contact',
              ].map((item) => (

                <li key={item}>

                  <Link
                    to={item === 'Home'
                      ? '/'
                      : `/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-amber-300 transition-all duration-300 hover:translate-x-2 inline-block"
                  >

                    {item}

                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>

            <h4 className="text-xl mb-8 font-semibold">
              Heritage Types
            </h4>

            <ul className="space-y-5">

              {[
                'Forts',
                'Temples',
                'Caves',
                'Palaces',
                'Museums',
                'Monuments',
              ].map((item) => (

                <li key={item}>

                  <Link
                    to="/collections"
                    className="text-gray-400 hover:text-amber-300 transition-all duration-300 hover:translate-x-2 inline-block"
                  >

                    {item}

                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>

            <h4 className="text-xl mb-8 font-semibold">
              Contact Info
            </h4>

            <div className="space-y-6">

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">

                  <MapPin size={18} className="text-amber-300" />

                </div>

                <div>

                  <h5 className="font-semibold mb-1">
                    Address
                  </h5>

                  <p className="text-gray-400 leading-7">
                    Kolhapur, Maharashtra,
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">

                  <Mail size={18} className="text-amber-300" />

                </div>

                <div>

                  <h5 className="font-semibold mb-1">
                    Email
                  </h5>

                  <p className="text-gray-400">
                    info@maharashtraheritage.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">

                  <Phone size={18} className="text-amber-300" />

                </div>

                <div>

                  <h5 className="font-semibold mb-1">
                    Phone
                  </h5>

                  <p className="text-gray-400">
                    +91 7758062651
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM */}
      <div className="relative z-10 border-t border-white/10">

        <div className="px-[8%] py-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 Maharashtra Heritage.
            All Rights Reserved.
          </p>

          <div className="flex gap-8 text-sm text-gray-500">

            <a href="#" className="hover:text-amber-300 transition-colors">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-amber-300 transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;