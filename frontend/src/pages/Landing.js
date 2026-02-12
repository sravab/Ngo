import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Users, Activity, ArrowRight } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-700 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                CareConnect
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/admin")}
                className="text-slate-600 hover:text-slate-900"
                data-testid="admin-dashboard-link"
              >
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Tetris Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: 7 columns */}
            <div className="lg:col-span-7 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="inline-flex items-center space-x-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium border border-teal-200">
                <Activity className="w-4 h-4" />
                <span>Empowering Communities Through Healthcare</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Healthcare Support<br />
                <span className="text-teal-700">For Everyone</span>
              </h1>
              
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                Connect with medical professionals, get instant support, and make a difference in your community. 
                Our AI-powered platform helps NGOs manage patient requests efficiently and volunteers make an impact.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => navigate("/patient-support")}
                  className="bg-teal-700 text-white hover:bg-teal-800 shadow-lg shadow-teal-900/20 h-14 px-8 text-lg rounded-lg transition-all hover:-translate-y-0.5 active:scale-95"
                  data-testid="request-support-btn"
                >
                  Request Support
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                
                <Button
                  onClick={() => navigate("/volunteer-register")}
                  variant="outline"
                  className="bg-white text-slate-700 border-2 border-slate-200 hover:bg-slate-50 hover:border-slate-300 h-14 px-8 text-lg rounded-lg transition-all hover:-translate-y-0.5"
                  data-testid="become-volunteer-btn"
                >
                  Become a Volunteer
                </Button>
              </div>
            </div>

            {/* Right: 5 columns */}
            <div className="lg:col-span-5 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="relative">
                <div className="absolute inset-0 bg-teal-700/10 rounded-2xl blur-3xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1659353888096-cc5e333db5e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwZnJpZW5kbHl8ZW58MHx8fHwxNzcwOTIwOTU2fDA&ixlib=rb-4.1.0&q=85"
                  alt="Doctor consulting with patient"
                  className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
              How We Help
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our platform bridges the gap between those who need help and those who can provide it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1" data-testid="feature-ai-summary">
              <div className="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Activity className="w-8 h-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                AI-Powered Triage
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our smart system analyzes patient descriptions and automatically prioritizes cases, ensuring urgent matters get immediate attention.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1" data-testid="feature-patient-support">
              <div className="w-14 h-14 bg-sky-100 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Quick Patient Support
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Submit your medical concerns through our easy-to-use form. Get connected with the right healthcare resources quickly.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1" data-testid="feature-volunteer">
              <div className="w-14 h-14 bg-rose-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Volunteer Network
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Join our community of healthcare volunteers. Make a real difference by offering your skills and time to those in need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-teal-700 rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(15,118,110,0.15)]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-12 lg:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Ready to Make a Difference?
                </h2>
                <p className="text-teal-50 text-lg mb-8 leading-relaxed">
                  Join hundreds of volunteers who are already helping their communities. Your skills and compassion can save lives.
                </p>
                <div>
                  <Button
                    onClick={() => navigate("/volunteer-register")}
                    className="bg-white text-teal-700 hover:bg-slate-50 h-14 px-8 text-lg rounded-lg shadow-lg transition-all hover:-translate-y-0.5 active:scale-95"
                    data-testid="cta-volunteer-btn"
                  >
                    Register as Volunteer
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1605376217538-5ed86f9e6b16?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwzfHxkaXZlcnNlJTIwZ3JvdXAlMjBvZiUyMHZvbHVudGVlcnMlMjBzbWlsaW5nfGVufDB8fHx8MTc3MDkyMDk2MHww&ixlib=rb-4.1.0&q=85"
                  alt="Group of diverse volunteers"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-teal-700 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
              CareConnect
            </span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2025 CareConnect NGO. Empowering communities through accessible healthcare.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;