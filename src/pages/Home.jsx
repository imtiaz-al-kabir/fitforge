import { Link } from 'react-router-dom';

const Home = () => {
  const featuredPrograms = [
    { title: 'Weight Training', id: 'weight-training', desc: 'Build size and strength with our comprehensive free weights area.' },
    { title: 'Cardio Fitness', id: 'cardio', desc: 'Improve endurance and stamina with top-tier treadmills, bikes, and rowers.' },
    { title: 'Yoga & Mobility', id: 'yoga', desc: 'Enhance flexibility and core strength with daily instructor-led classes.' }
  ];
  return (
    <div className="pb-16">
      <div className="bg-zinc-900 text-white min-h-[80vh] flex items-center justify-center text-center px-4 relative overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" 
            alt="FitForge Gym" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/70 via-transparent to-zinc-900"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="inline-block px-4 py-1.5 bg-orange-600/20 border border-orange-500/30 rounded-full text-orange-500 font-bold tracking-widest text-xs mb-4 uppercase">
            Forge Your Destiny
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-none">
            FORGE YOUR <span className="text-orange-500">ULTIMATE</span> SELF
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-medium">
            Join a community dedicated to building strength, endurance, and character. Premium equipment and expert coaching await.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="bg-orange-600 hover:bg-orange-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-orange-900/20">
              Start Your Free Trial
            </button>
            <Link to="/programs" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all text-center">
              View Programs
            </Link>
          </div>
        </div>
      </div>
      
      {/* Featured section placeholder */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-zinc-900 mb-4">OUR FEATURED PROGRAMS</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPrograms.map(p => (
            <Link key={p.id} to={`/programs/${p.id}`} className="group block h-full">
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 h-full flex flex-col transition-all group-hover:shadow-xl group-hover:border-orange-200 group-hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-zinc-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {p.title}
                </h3>
                <p className="text-gray-600 flex-grow">{p.desc}</p>
                <div className="mt-6 flex items-center text-orange-600 font-bold group-hover:text-orange-500">
                  Learn more 
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* NEW SECTION: Why Choose Us */}
      <div className="bg-zinc-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold mb-4">WHY CHOOSE FITFORGE</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-16"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-6">
              <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">24/7 Access</h3>
              <p className="text-gray-400">Train whenever it suits your lifestyle. Our facility is open round the clock for members.</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Expert Coaches</h3>
              <p className="text-gray-400">Our certified trainers have years of experience and are ready to push you to the next level.</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium Facility</h3>
              <p className="text-gray-400">Enjoy top-of-the-line equipment, recovery rooms, and spacious training floors.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
