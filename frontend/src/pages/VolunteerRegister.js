import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Heart, ArrowLeft, Loader2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const VolunteerRegister = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    skills: "",
    availability: "",
    contact: "",
    area_of_service: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.skills || !formData.availability || 
        !formData.contact || !formData.area_of_service) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/volunteer`, formData);

      toast.success(
        <div>
          <div className="font-semibold">Registration Successful!</div>
          <div className="text-sm mt-1">Thank you for joining our volunteer network. We'll contact you soon.</div>
        </div>,
        { duration: 5000 }
      );

      // Reset form
      setFormData({
        name: "",
        skills: "",
        availability: "",
        contact: "",
        area_of_service: ""
      });

      // Navigate to home after a delay
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Error submitting volunteer registration:", error);
      toast.error("Failed to submit registration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate("/")}>
              <div className="w-10 h-10 bg-teal-700 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                CareConnect
              </span>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="text-slate-600 hover:text-slate-900"
              data-testid="back-to-home-btn"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </nav>

      {/* Form Section */}
      <section className="py-12 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/80 backdrop-blur-md border border-white/20 shadow-xl rounded-xl p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Volunteer Registration
              </h1>
              <p className="text-slate-600 leading-relaxed">
                Join our community of healthcare volunteers and make a real difference in people's lives.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="volunteer-name-input"
                  required
                />
              </div>

              {/* Skills */}
              <div>
                <Label htmlFor="skills" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Skills *
                </Label>
                <Textarea
                  id="skills"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="e.g., Nursing, First Aid, Medical Administration, Counseling..."
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 min-h-[100px] text-base rounded-md"
                  data-testid="volunteer-skills-input"
                  required
                />
              </div>

              {/* Availability */}
              <div>
                <Label htmlFor="availability" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Availability *
                </Label>
                <Input
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  placeholder="e.g., Weekends, Mon-Fri evenings, Full-time..."
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="volunteer-availability-input"
                  required
                />
              </div>

              {/* Contact */}
              <div>
                <Label htmlFor="contact" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Contact (Email or Phone) *
                </Label>
                <Input
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Email or phone number"
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="volunteer-contact-input"
                  required
                />
              </div>

              {/* Area of Service */}
              <div>
                <Label htmlFor="area_of_service" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Area of Service *
                </Label>
                <Input
                  id="area_of_service"
                  name="area_of_service"
                  value={formData.area_of_service}
                  onChange={handleChange}
                  placeholder="e.g., Emergency Response, Mental Health Support, Home Care..."
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="volunteer-area-input"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-700 text-white hover:bg-teal-800 shadow-lg shadow-teal-900/20 h-14 text-lg rounded-lg transition-all hover:-translate-y-0.5 active:scale-95"
                data-testid="submit-volunteer-registration-btn"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Registering...
                  </>
                ) : (
                  "Register as Volunteer"
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VolunteerRegister;