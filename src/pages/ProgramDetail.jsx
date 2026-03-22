import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, CalendarHeart } from 'lucide-react';

const ProgramDetail = () => {
  const { programId } = useParams();
  
  const programData = {
    'weight-training': { 
      title: 'Weight Training', 
      subtitle: 'Build raw power and sculpted muscle.',
      desc: 'Build size and strength with our comprehensive free weights area. Featuring Olympic racks, full dumbbell sets up to 150lbs, and specialized plate-loaded machines. Whether you are a competitive powerlifter or a beginner looking to tone up, our weight room provides the perfect environment.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop',
      features: ['8 Olympic Lifting Platforms', 'Dumbbells from 5lbs to 150lbs', 'Assortment of Arsenal & Hammer Strength Machines', 'Chalk-friendly zones'],
      schedule: 'Open 24/7 (Staffed coaching available 8am-8pm)'
    },
    'cardio': { 
      title: 'Cardio Fitness', 
      subtitle: 'Push your endurance to the limit.',
      desc: 'Improve endurance and stamina with top-tier treadmills, bikes, stair climbers, and rowers. All machines are equipped with tracking capabilities, streaming entertainment screens, and heart-rate monitoring to keep your conditioning on track.', 
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop',
      features: ['Woodway & Matrix Treadmills', 'Concept2 Rowers & SkiErgs', 'StairMaster Gauntlets', 'Interactive Pelotons'],
      schedule: 'Open 24/7'
    },
    'yoga': { 
      title: 'Yoga & Mobility', 
      subtitle: 'Find your center and enhance your flexibility.',
      desc: 'Enhance flexibility and core strength with daily instructor-led classes. Our dedicated yoga studio provides a calm, temperature-controlled environment away from the clanging weights, perfect for all practice levels from Vinyasa flow to restorative Yin yoga.', 
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1470&auto=format&fit=crop',
      features: ['Heated Studio Options', 'Complimentary Manduka Mats', 'Sound Bath Meditation Sessions', 'Beginner to Advanced Flows'],
      schedule: 'Classes daily at 7:00 AM, 12:00 PM, and 6:30 PM'
    }
  };

  const program = programData[programId];

  if (!program) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-extrabold mb-4">Program Not Found</h1>
        <p className="text-gray-600 mb-8">We could not find the program you are looking for.</p>
        <Link to="/programs" className="text-orange-600 font-bold hover:underline">Return to Programs</Link>
      </div>
    );
  }

  return (
    <div className="pb-24 bg-white">
      {/* Hero Header */}
      <div className="relative h-[250px] md:h-[400px] flex items-end pb-12 overflow-hidden shadow-inner">
        <div className="absolute inset-0 z-0">
          <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <Link to="/programs" className="inline-flex items-center text-orange-400 hover:text-orange-300 font-medium mb-6 transition-colors shadow-sm bg-black/30 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all programs
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-1 w-12 bg-orange-500 rounded-full"></div>
            <span className="text-orange-500 font-bold tracking-wider uppercase text-xs md:text-sm">FitForge Program</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-2 tracking-tight">{program.title}</h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl font-medium">{program.subtitle}</p>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 mb-6">About the Program</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {program.desc}
            </p>
          </div>
          
          <div className="bg-zinc-50 border border-zinc-100 p-8 rounded-3xl shadow-sm">
            <h3 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-3">
              <CheckCircle className="w-7 h-7 text-orange-600" /> 
              What's Included
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {program.features.map((feat, idx) => (
                <li key={idx} className="flex items-start text-gray-700">
                  <div className="w-2 h-2 mt-2 mr-3 bg-orange-500 rounded-full shrink-0"></div>
                  <span className="font-medium text-lg">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Sidebar Info */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 text-white p-8 rounded-3xl sticky top-24 shadow-2xl border border-zinc-800">
            <h3 className="text-2xl font-bold mb-6 border-b border-zinc-700 pb-4">Program Details</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-2xl text-orange-500 shrink-0 border border-zinc-700">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Schedule</h4>
                  <p className="font-medium">{program.schedule}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-2xl text-orange-500 shrink-0 border border-zinc-700">
                  <CalendarHeart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Trial Run</h4>
                  <p className="font-medium">First session is free</p>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-orange-900/40 text-lg border border-orange-500/50">
              Book Your Session
            </button>
            <p className="text-center text-sm text-gray-500 mt-4 tracking-wide">No credit card required for trial.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;
