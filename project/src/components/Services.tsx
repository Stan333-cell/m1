import { Droplets, Sparkles, Wind, Disc, Armchair, Wrench } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Droplets className="w-12 h-12" />,
      title: 'Spălare Exterioară Premium',
      description: 'Spumare activă, curățare delicată și eficientă, uscare rapidă și aplicare soluții de protecție pentru caroserie.',
      features: ['Spumare activă', 'Protecție caroserie', 'Uscare profesională']
    },
    {
      icon: <Disc className="w-12 h-12" />,
      title: 'Îngrijire Jante & Anvelope',
      description: 'Degresare profesională jante, luciu anvelope și aplicare dressing pentru o strălucire impecabilă.',
      features: ['Degresare jante', 'Luciu anvelope', 'Dressing protector']
    },
    {
      icon: <Armchair className="w-12 h-12" />,
      title: 'Curățare Interioară Completă',
      description: 'Aspirare completă, curățare și hidratare bord, plastice, chedere și presuri pentru un interior ca nou.',
      features: ['Aspirare completă', 'Hidratare materiale', 'Curățare geamuri']
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Tratament Piele Premium',
      description: 'Curățare și hidratare piele cu produse speciale premium. Reduce uzura și readuce aspectul de piele nouă.',
      features: ['Curățare profundă', 'Hidratare intensivă', 'Protecție UV']
    },
    {
      icon: <Wind className="w-12 h-12" />,
      title: 'Injecție-Extracție',
      description: 'Curățare profesională pentru scaune din material, mochete și presuri cu tehnologie avansată de extracție.',
      features: ['Îndepărtare pete', 'Curățare profundă', 'Uscare rapidă']
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Servicii Extra',
      description: 'Curățare compartiment motor, alimentare lichid parbriz și alte servicii personalizate la cerere.',
      features: ['Compartiment motor', 'Lichid parbriz', 'Servicii personalizate']
    }
  ];

  return (
    <section id="services" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Serviciile <span className="text-[#C9A961]">Noastre</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Oferim o gamă completă de servicii profesionale de detailing auto, adaptate nevoilor tale
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-zinc-950 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 hover:transform hover:scale-105 group"
            >
              <div className="text-[#C9A961] mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <span className="w-1.5 h-1.5 bg-[#C9A961] rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-6 text-[#C9A961] font-semibold hover:text-[#B89951] transition-colors duration-200 flex items-center group">
                Află mai mult
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
