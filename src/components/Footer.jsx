import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, Dumbbell } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-gray-300 py-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <Dumbbell className="h-8 w-8 text-orange-500" />
              <span className="font-bold text-2xl tracking-tighter text-white">FitForge</span>
            </Link>
            <p className="text-sm text-gray-400 mt-4 leading-relaxed">
              Forging elite fitness in a welcoming, community-driven environment. Your journey to greatness starts here.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-orange-500 transition-colors text-sm">Home</Link></li>
              <li><Link to="/programs" className="hover:text-orange-500 transition-colors text-sm">Programs</Link></li>
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors text-sm">Blog</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider text-sm">Programs</h3>
            <ul className="space-y-2">
              <li><Link to="/programs/weight-training" className="hover:text-orange-500 transition-colors text-sm">Weight Training</Link></li>
              <li><Link to="/programs/cardio" className="hover:text-orange-500 transition-colors text-sm">Cardio Fitness</Link></li>
              <li><Link to="/programs/yoga" className="hover:text-orange-500 transition-colors text-sm">Yoga & Mobility</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-sm">123 Iron Street, Fitness City, FC 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="text-sm">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="text-sm">info@fitforge.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-zinc-900 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} FitForge Gym. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
