import React from 'react';
import { useParams } from 'react-router-dom';
import { artifacts } from '../data/artifacts';

const ArtifactDetails: React.FC = () => {

  const { slug } = useParams();

  const artifact = artifacts.find(
    (a) => a.slug === slug
  );

  if (!artifact) {

    return (
      <div className="min-h-screen flex items-center justify-center text-4xl">
        Heritage Site Not Found
      </div>
    );
  }

  return (

    <div className="bg-[#f8f5ef] min-h-screen">

      {/* HERO */}
      <section className="relative h-[90vh] overflow-hidden">

        <img
          src={artifact.image}
          alt={artifact.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute bottom-20 left-[8%] text-white">

          <p className="uppercase tracking-[4px] text-amber-300 mb-4">
            {artifact.category}
          </p>

          <h1
            className="text-7xl mb-6"
            style={{ fontFamily: "'Prata', serif" }}
          >
            {artifact.title}
          </h1>

          <p className="text-xl">
            {artifact.location}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-[8%] py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* LEFT */}
          <div>

            <h2
              className="text-4xl mb-8"
              style={{ fontFamily: "'Prata', serif" }}
            >
              About This Heritage
            </h2>

            <p className="text-gray-700 leading-9 text-lg mb-12">
              {artifact.description}
            </p>

            <h3
              className="text-3xl mb-6"
              style={{ fontFamily: "'Prata', serif" }}
            >
              Historical Significance
            </h3>

            <p className="text-gray-600 leading-9 mb-16">
              {artifact.history}
            </p>

            {/* GALLERY */}
            <div>

              <h3
                className="text-3xl mb-8"
                style={{ fontFamily: "'Prata', serif" }}
              >
                Gallery
              </h3>

              <div className="grid grid-cols-2 gap-6">

                {artifact.gallery.map((img, index) => (

                  <img
                    key={index}
                    src={img}
                    alt=""
                    className="rounded-3xl h-72 w-full object-cover hover:scale-105 transition-all duration-500"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>

            <div className="bg-white p-10 rounded-[35px] shadow-2xl sticky top-32">

              <h3
                className="text-3xl mb-10"
                style={{ fontFamily: "'Prata', serif" }}
              >
                Visitor Info
              </h3>

              <div className="space-y-8">

                <div>
                  <h4 className="font-bold mb-2">
                    Timings
                  </h4>

                  <p className="text-gray-500">
                    {artifact.timings}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold mb-2">
                    Best Time
                  </h4>

                  <p className="text-gray-500">
                    {artifact.bestTime}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold mb-2">
                    Entry Fee
                  </h4>

                  <p className="text-gray-500">
                    {artifact.entryFee}
                  </p>
                </div>
              </div>

              {/* MAP */}
             <div className="mt-12">

  <h4 className="font-bold mb-4">
    Google Map
  </h4>

  <iframe
    src={artifact.map}
    width="100%"
    height="300"
    loading="lazy"
    className="rounded-3xl"
  ></iframe>

</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArtifactDetails;