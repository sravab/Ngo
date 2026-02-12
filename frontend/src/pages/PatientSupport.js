import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Heart, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PatientSupport = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    age: "",
    contact_number: "",
    email: "",
    medical_issue: "",
    description: "",
    location: ""
  });
  const [aiSummary, setAiSummary] = useState({
    summary: "",
    priority: ""
  });

  // Real-time AI summary generation
  useEffect(() => {
    if (formData.description.length > 10 && formData.medical_issue) {
      generateSummaryPreview();
    } else {
      setAiSummary({ summary: "", priority: "" });
    }
  }, [formData.description, formData.medical_issue]);

  const generateSummaryPreview = async () => {
    try {
      const response = await axios.post(`${API}/generate-summary`, null, {
        params: {
          description: formData.description,
          medical_issue: formData.medical_issue
        }
      });
      setAiSummary(response.data);
    } catch (error) {
      console.error("Error generating summary:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, medical_issue: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.full_name || !formData.age || !formData.contact_number || 
        !formData.email || !formData.medical_issue || !formData.description || !formData.location) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/patient`, {
        ...formData,
        age: parseInt(formData.age)
      });

      toast.success(
        <div>
          <div className="font-semibold">Request Submitted Successfully!</div>
          <div className="text-sm mt-1">{response.data.ai_summary}</div>
        </div>,
        { duration: 5000 }
      );

      // Reset form
      setFormData({
        full_name: "",
        age: "",
        contact_number: "",
        email: "",
        medical_issue: "",
        description: "",
        location: ""
      });
      setAiSummary({ summary: "", priority: "" });

      // Navigate to home after a delay
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Error submitting patient request:", error);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Low":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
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
                Patient Support Request
              </h1>
              <p className="text-slate-600 leading-relaxed">
                Fill in your details below and our AI will analyze your request to ensure proper care.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <Label htmlFor="full_name" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Full Name *
                </Label>
                <Input
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="patient-name-input"
                  required
                />
              </div>

              {/* Age & Contact Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="age" className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Age *
                  </Label>
                  <Input
                    id="age"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Age"
                    className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                    data-testid="patient-age-input"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="contact_number" className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Contact Number *
                  </Label>
                  <Input
                    id="contact_number"
                    name="contact_number"
                    value={formData.contact_number}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                    data-testid="patient-contact-input"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="patient-email-input"
                  required
                />
              </div>

              {/* Medical Issue */}
              <div>
                <Label htmlFor="medical_issue" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Medical Issue *
                </Label>
                <Select onValueChange={handleSelectChange} value={formData.medical_issue}>
                  <SelectTrigger 
                    className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                    data-testid="medical-issue-select"
                  >
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Emergency" data-testid="issue-emergency">Emergency</SelectItem>
                    <SelectItem value="General Consultation" data-testid="issue-consultation">General Consultation</SelectItem>
                    <SelectItem value="Mental Health" data-testid="issue-mental-health">Mental Health</SelectItem>
                    <SelectItem value="Medication Support" data-testid="issue-medication">Medication Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Please describe your medical concern in detail..."
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 min-h-[120px] text-base rounded-md"
                  data-testid="patient-description-input"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <Label htmlFor="location" className="text-sm font-medium text-slate-700 mb-1.5 block">
                  Location *
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, State"
                  className="bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500/20 h-12 text-base rounded-md"
                  data-testid="patient-location-input"
                  required
                />
              </div>

              {/* AI Summary Preview */}
              {aiSummary.summary && (
                <div 
                  className="bg-sky-50 border border-sky-200 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-2 duration-300"
                  aria-live="polite"
                  data-testid="ai-summary-preview"
                >
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold text-sky-900">AI Analysis</p>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getPriorityColor(aiSummary.priority)}`}>
                          {aiSummary.priority} Priority
                        </span>
                      </div>
                      <p className="text-sm text-sky-800 leading-relaxed">
                        {aiSummary.summary}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-700 text-white hover:bg-teal-800 shadow-lg shadow-teal-900/20 h-14 text-lg rounded-lg transition-all hover:-translate-y-0.5 active:scale-95"
                data-testid="submit-patient-request-btn"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatientSupport;