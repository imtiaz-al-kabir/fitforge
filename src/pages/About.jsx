import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="pb-16 bg-white">
      <div className="bg-zinc-900 text-white py-24 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">ABOUT FITFORGE</h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
        <p className="text-xl max-w-3xl mx-auto text-gray-300 leading-relaxed">
          More than just a gym, we are a community of dedicated individuals forging our ultimate selves through sweat, discipline, and mutual support.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" 
            alt="Gym Interior" 
            className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
          />
        </div>
        <div className="w-full md:w-1/2 space-y-8">
          <div>
            <h2 className="text-4xl font-extrabold text-zinc-900 mb-6">OUR MISSION</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              FitForge was established in 2024 to provide a premium fitness experience for athletes of all levels. Our state-of-the-art facility combines modern equipment with expert coaching to help you achieve your fitness goals. We believe that physical strength builds mental resilience.
            </p>
          </div>
          
          <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-100">
            <h3 className="text-2xl font-bold text-zinc-900 mb-6">What sets us apart?</h3>
            <ul className="space-y-4">
              {['State-of-the-art equipment from Rogue and Eleiko', 'Dedicated powerlifting and Olympic lifting platforms', 'Sauna and cold plunge recovery zone', 'Nutrition bar with premium supplements'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-orange-600 mt-1 shrink-0 w-5 h-5" />
                  <span className="text-gray-700 font-medium text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
