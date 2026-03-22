import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Programs = () => {
  const programs = [
    { 
      title: 'Weight Training', 
      id: 'weight-training', 
      desc: 'Build size and strength with our comprehensive free weights area, Olympic lifting platforms, and specialized machines.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop'
    },
    { 
      title: 'Cardio Fitness', 
      id: 'cardio', 
      desc: 'Improve endurance and stamina with top-tier treadmills, bikes, stair climbers, and interactive rowers.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format&fit=crop'
    },
    { 
      title: 'Yoga & Mobility', 
      id: 'yoga', 
      desc: 'Enhance flexibility, core strength, and mental resilience with our daily instructor-led studio classes.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-zinc-50 min-h-screen pb-24">
      <div className="bg-zinc-900 text-white py-24 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">OUR PROGRAMS</h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
        <p className="text-xl max-w-2xl mx-auto text-gray-300">
          Find the perfect training style to forge your ultimate self. All programs include expert coaching and premium facility access.
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {programs.map(p => (
            <Link key={p.id} to={`/programs/${p.id}`} className="group block h-full">
              <div className="bg-white rounded-3xl overflow-hidden shadow-md h-full transition-all duration-300 group-hover:shadow-2xl hover:-translate-y-2 border border-gray-100 flex flex-col">
                <div className="h-56 overflow-hidden relative">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-zinc-900 mb-4 group-hover:text-orange-600 transition-colors">{p.title}</h2>
                  <p className="text-gray-600 leading-relaxed flex-grow">{p.desc}</p>
                  <div className="mt-8 flex items-center text-orange-600 font-bold group-hover:text-orange-500 bg-orange-50 w-max px-4 py-2 rounded-full">
                    Explore Program
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;
