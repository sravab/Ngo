import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Heart, ArrowLeft, Users, Activity, Calendar, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("patients");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [patientsRes, volunteersRes] = await Promise.all([
        axios.get(`${API}/patients`),
        axios.get(`${API}/volunteers`)
      ]);
      setPatients(patientsRes.data);
      setVolunteers(volunteersRes.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Failed to load dashboard data");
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

      {/* Dashboard Content */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Admin Dashboard
            </h1>
            <p className="text-slate-600 leading-relaxed">
              Manage patient requests and volunteer registrations.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm" data-testid="stat-total-requests">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-500">Total Requests</span>
                <Activity className="w-5 h-5 text-teal-700" />
              </div>
              <p className="text-3xl font-bold text-slate-900">{patients.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm" data-testid="stat-volunteers">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-500">Volunteers</span>
                <Users className="w-5 h-5 text-sky-600" />
              </div>
              <p className="text-3xl font-bold text-slate-900">{volunteers.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm" data-testid="stat-high-priority">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-500">High Priority</span>
                <AlertCircle className="w-5 h-5 text-rose-500" />
              </div>
              <p className="text-3xl font-bold text-slate-900">
                {patients.filter(p => p.priority === "High").length}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="border-b border-slate-200">
              <div className="flex">
                <button
                  onClick={() => setActiveTab("patients")}
                  className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                    activeTab === "patients"
                      ? "text-teal-700 border-b-2 border-teal-700 bg-teal-50/50"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                  data-testid="tab-patients"
                >
                  Patient Requests ({patients.length})
                </button>
                <button
                  onClick={() => setActiveTab("volunteers")}
                  className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                    activeTab === "volunteers"
                      ? "text-teal-700 border-b-2 border-teal-700 bg-teal-50/50"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                  data-testid="tab-volunteers"
                >
                  Volunteers ({volunteers.length})
                </button>
              </div>
            </div>

            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block w-8 h-8 border-4 border-teal-700 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-slate-600 mt-4">Loading data...</p>
                </div>
              ) : (
                <>
                  {/* Patient Requests Tab */}
                  {activeTab === "patients" && (
                    <div className="space-y-4">
                      {patients.length === 0 ? (
                        <div className="text-center py-12">
                          <Activity className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                          <p className="text-slate-500">No patient requests yet</p>
                        </div>
                      ) : (
                        patients.map((patient, index) => (
                          <div
                            key={patient.id}
                            className="bg-slate-50 rounded-lg p-6 hover:bg-slate-100 transition-colors"
                            data-testid={`patient-card-${index}`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-semibold text-slate-900">{patient.full_name}</h3>
                                <p className="text-sm text-slate-500">{patient.email} | {patient.contact_number}</p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(patient.priority)}`}>
                                {patient.priority} Priority
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 text-sm">
                              <div>
                                <span className="text-slate-500">Age:</span>
                                <span className="text-slate-900 ml-2 font-medium">{patient.age} years</span>
                              </div>
                              <div>
                                <span className="text-slate-500">Location:</span>
                                <span className="text-slate-900 ml-2 font-medium">{patient.location}</span>
                              </div>
                              <div>
                                <span className="text-slate-500">Issue:</span>
                                <span className="text-slate-900 ml-2 font-medium">{patient.medical_issue}</span>
                              </div>
                              <div>
                                <span className="text-slate-500">Submitted:</span>
                                <span className="text-slate-900 ml-2 font-medium">{formatDate(patient.timestamp)}</span>
                              </div>
                            </div>
                            <div className="mb-3">
                              <p className="text-sm text-slate-500 mb-1">Description:</p>
                              <p className="text-sm text-slate-700 leading-relaxed">{patient.description}</p>
                            </div>
                            <div className="bg-sky-50 border border-sky-200 rounded-lg p-3">
                              <p className="text-xs font-semibold text-sky-900 mb-1">AI Summary:</p>
                              <p className="text-sm text-sky-800">{patient.ai_summary}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Volunteers Tab */}
                  {activeTab === "volunteers" && (
                    <div className="space-y-4">
                      {volunteers.length === 0 ? (
                        <div className="text-center py-12">
                          <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                          <p className="text-slate-500">No volunteer registrations yet</p>
                        </div>
                      ) : (
                        volunteers.map((volunteer, index) => (
                          <div
                            key={volunteer.id}
                            className="bg-slate-50 rounded-lg p-6 hover:bg-slate-100 transition-colors"
                            data-testid={`volunteer-card-${index}`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-semibold text-slate-900">{volunteer.name}</h3>
                                <p className="text-sm text-slate-500">{volunteer.contact}</p>
                              </div>
                              <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Active
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 text-sm">
                              <div>
                                <span className="text-slate-500">Availability:</span>
                                <span className="text-slate-900 ml-2 font-medium">{volunteer.availability}</span>
                              </div>
                              <div>
                                <span className="text-slate-500">Registered:</span>
                                <span className="text-slate-900 ml-2 font-medium">{formatDate(volunteer.timestamp)}</span>
                              </div>
                            </div>
                            <div className="mb-2">
                              <p className="text-sm text-slate-500 mb-1">Skills:</p>
                              <p className="text-sm text-slate-700 leading-relaxed">{volunteer.skills}</p>
                            </div>
                            <div>
                              <p className="text-sm text-slate-500 mb-1">Area of Service:</p>
                              <p className="text-sm text-slate-700 leading-relaxed">{volunteer.area_of_service}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;