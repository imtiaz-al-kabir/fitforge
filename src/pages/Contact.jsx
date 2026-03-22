import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-zinc-50 min-h-screen pb-24">
      <div className="bg-zinc-900 text-white py-24 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">CONTACT US</h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
        <p className="text-xl max-w-2xl mx-auto text-gray-300">
          Have questions? Ready to start your free trial? Drop us a message or visit us in person.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="text-3xl font-extrabold text-zinc-900 mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows="5" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-lg transition-transform transform hover:scale-[1.02]">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-12 lg:pt-8">
            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 mb-8">Location & Hours</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 shrink-0">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">Our Facility</h3>
                    <p className="text-gray-600 leading-relaxed">123 Iron Street<br/>Fitness City, FC 90210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 shrink-0">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">Operating Hours</h3>
                    <p className="text-gray-600 leading-relaxed">Members: 24/7 Access<br/>Staffed Hours: 6:00 AM - 10:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">Call Us</h3>
                    <p className="text-gray-600 leading-relaxed">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 shrink-0">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">Email Us</h3>
                    <p className="text-gray-600 leading-relaxed">info@fitforge.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Placeholder Map */}
            <div className="relative bg-zinc-200 w-full h-64 rounded-3xl flex items-center justify-center text-zinc-500 font-bold overflow-hidden shadow-inner isolate">
               <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" alt="Map View" className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply z-0" />
               <div className="absolute inset-0 bg-blue-900/20 z-10"></div>
               <span className="relative text-xl bg-white px-6 py-3 rounded-xl shadow-lg z-20 font-extrabold text-zinc-800">Map View</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
