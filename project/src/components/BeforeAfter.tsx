import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);

  const gallery = [
    {
      before: 'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Detailing Exterior Complet',
      description: 'Spălare completă, polish și protecție caroserie'
    },
    {
      before: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/6873871/pexels-photo-6873871.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Curățare Interioară Premium',
      description: 'Aspirare, curățare tapițerie și hidratare piele'
    },
    {
      before: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Îngrijire Jante & Anvelope',
      description: 'Degresare profesională și aplicare protecție'
    }
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Înainte & <span className="text-[#C9A961]">După</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Rezultate reale care vorbesc de la sine. Vezi transformarea mașinilor noastre.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="relative group">
              <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-sm font-bold text-sm z-10 uppercase tracking-wide">
                Înainte
              </div>
              <img
                src={gallery[activeIndex].before}
                alt="Before"
                className="w-full h-[400px] object-cover rounded-lg shadow-2xl"
              />
            </div>

            <div className="relative group">
              <div className="absolute top-4 left-4 bg-[#C9A961] text-black px-4 py-2 rounded-sm font-bold text-sm z-10 uppercase tracking-wide">
                După
              </div>
              <img
                src={gallery[activeIndex].after}
                alt="After"
                className="w-full h-[400px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              {gallery[activeIndex].title}
            </h3>
            <p className="text-gray-400">{gallery[activeIndex].description}</p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-zinc-950 border border-[#C9A961]/20 rounded-full flex items-center justify-center text-[#C9A961] hover:bg-[#C9A961] hover:text-black transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {gallery.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-8 bg-[#C9A961]'
                      : 'w-2 bg-[#C9A961]/30 hover:bg-[#C9A961]/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-zinc-950 border border-[#C9A961]/20 rounded-full flex items-center justify-center text-[#C9A961] hover:bg-[#C9A961] hover:text-black transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-zinc-950 rounded-lg border border-[#C9A961]/20">
            <div className="text-4xl font-bold text-[#C9A961] mb-2">500+</div>
            <p className="text-gray-400">Mașini Transformate</p>
          </div>
          <div className="text-center p-6 bg-zinc-950 rounded-lg border border-[#C9A961]/20">
            <div className="text-4xl font-bold text-[#C9A961] mb-2">100%</div>
            <p className="text-gray-400">Clienți Mulțumiți</p>
          </div>
          <div className="text-center p-6 bg-zinc-950 rounded-lg border border-[#C9A961]/20">
            <div className="text-4xl font-bold text-[#C9A961] mb-2">5★</div>
            <p className="text-gray-400">Rating Mediu</p>
          </div>
        </div>
      </div>
    </section>
  );
}
