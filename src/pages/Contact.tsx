import React, { useState } from 'react';
import axios from 'axios';
import {
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
const Contact: React.FC = () => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState('');

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    setLoading(true);

    setError('');

    try {

      await axios.post(
        'http://localhost:5000/contact',
        form
      );

      setSubmitted(true);

      setForm({
        name: '',
        email: '',
        message: '',
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 4000);

    } catch (err: any) {

      console.log(err);

      if (err.response) {

        setError(
          err.response.data.message || 'Server Error'
        );

      } else {

        setError('Server not connected');
      }

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="bg-[#f8f5ef] min-h-screen pt-32 pb-24 px-[5%]">

      {/* TOP */}
      <div className="text-center mb-20">

        <p className="uppercase tracking-[5px] text-sm text-amber-700 mb-4 font-semibold">
          Maharashtra Heritage
        </p>

        <h1
          className="text-6xl text-[#1c1c1c] mb-6"
          style={{ fontFamily: "'Prata', serif" }}
        >
          Contact Us
        </h1>

        <p className="max-w-3xl mx-auto text-gray-600 leading-8 text-lg">
          Have questions about Maharashtra’s forts,
          temples, caves, or heritage places?
          We'd love to hear from you.
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 max-w-7xl mx-auto">

        {/* LEFT FORM */}
        <div className="bg-white rounded-[40px] shadow-2xl p-10 md:p-14">

          <div className="mb-10">

            <p className="uppercase tracking-[4px] text-sm text-amber-700 mb-3 font-semibold">
              Send Message
            </p>

            <h2
              className="text-4xl text-[#1c1c1c]"
              style={{ fontFamily: "'Prata', serif" }}
            >
              We'd Love To Hear From You
            </h2>
          </div>

          {submitted && (

            <div className="bg-green-100 border border-green-300 text-green-700 px-6 py-4 rounded-2xl mb-8">
              Message Sent Successfully ✅
            </div>
          )}

          {error && (

            <div className="bg-red-100 border border-red-300 text-red-700 px-6 py-4 rounded-2xl mb-8">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* NAME */}
            <div>

              <label className="block mb-3 font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-5 rounded-2xl border border-gray-300 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
              />
            </div>

            {/* EMAIL */}
            <div>

              <label className="block mb-3 font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-5 rounded-2xl border border-gray-300 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
              />
            </div>

            {/* MESSAGE */}
            <div>

              <label className="block mb-3 font-semibold text-gray-700">
                Message
              </label>

              <textarea
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
                rows={7}
                className="w-full px-6 py-5 rounded-3xl border border-gray-300 outline-none resize-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="group bg-[#1c1c1c] text-white px-10 py-5 rounded-full flex items-center gap-3 hover:bg-amber-700 transition-all duration-300 disabled:opacity-50"
            >

              {loading ? 'Sending...' : 'Send Message'}

              <Send
                size={18}
                className="group-hover:translate-x-1 transition-all"
              />
            </button>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-10">

          {/* CONTACT CARD */}
          <div className="bg-[#1c1c1c] text-white rounded-[40px] p-12 shadow-2xl">

            <p className="uppercase tracking-[4px] text-amber-300 text-sm mb-4">
              Contact Information
            </p>

            <h2
              className="text-4xl mb-10"
              style={{ fontFamily: "'Prata', serif" }}
            >
              Get In Touch
            </h2>

            <div className="space-y-8">

              {/* EMAIL */}
              <div className="flex items-start gap-5">

                <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center">
                  <Mail size={22} />
                </div>

                <div>

                  <h3 className="font-semibold text-lg mb-1">
                    Email
                  </h3>

                  <p className="text-gray-300">
                    mahaheritage@gmail.com
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-5">

                <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center">
                  <Phone size={22} />
                </div>

                <div>

                  <h3 className="font-semibold text-lg mb-1">
                    Phone
                  </h3>

                  <p className="text-gray-300">
                    +91 7758062651
                  </p>
                </div>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="mt-14">

              <h3 className="text-lg mb-6 font-semibold">
                Follow Us
              </h3>

              <div className="flex gap-5">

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
                    className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* QUOTE CARD */}
          <div className="bg-white rounded-[40px] p-12 shadow-2xl">

            <p className="uppercase tracking-[4px] text-sm text-amber-700 mb-4 font-semibold">
              Maharashtra Heritage
            </p>

            <h3
              className="text-3xl text-[#1c1c1c] leading-[1.5]"
              style={{ fontFamily: "'Prata', serif" }}
            >
              “Preserving the glory of Maharashtra’s
              forts, temples, caves, and culture
              for future generations.”
            </h3>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;