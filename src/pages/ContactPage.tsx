import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Globe,
  ExternalLink,
  MessageSquare,
  Building,
} from 'lucide-react';
import { COLLEGE_INFO } from '../data/mockData';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Admission Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Admission Inquiry',
        message: '',
      });
    }, 5000);
  };

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Contact &amp; Campus Location
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We welcome prospective students, parents, and visitors to Nobel Multiple College. Reach out to our admissions counselors or visit our Bardibas campus.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm font-display">Campus Address</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {COLLEGE_INFO.location} <br />
                Near East-West Highway, Madhesh Province
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm font-display">Phone &amp; Admissions</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Office: <a href={`tel:${COLLEGE_INFO.phone1}`} className="text-blue-900 font-bold hover:underline">{COLLEGE_INFO.phone1}</a> <br />
                Hotline: <a href={`tel:${COLLEGE_INFO.phone2}`} className="text-blue-900 font-bold hover:underline">{COLLEGE_INFO.phone2}</a>
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm font-display">Email Queries</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                General: <a href={`mailto:${COLLEGE_INFO.email}`} className="text-blue-900 hover:underline">{COLLEGE_INFO.email}</a> <br />
                Admissions: admissions@nobelcollege.edu.np
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm font-display">Office Working Hours</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sunday – Friday: <strong>6:30 AM – 5:00 PM</strong> <br />
                Saturday: Closed (Except Admissions Season)
              </p>
            </div>
          </div>

          {/* Form and Map Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Contact Inquiry Form */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-display">Send Us an Inquiry</h3>
                <p className="text-xs text-slate-500 mt-1">Our academic counseling team will respond within 24 hours.</p>
              </div>

              {submitted ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2 text-emerald-900">
                  <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-600" />
                  <h4 className="font-bold text-base">Inquiry Successfully Submitted!</h4>
                  <p className="text-xs text-emerald-700">Thank you for writing to Nobel Multiple College. We will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Roshan Yadav"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="98XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Inquiry Subject *</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none bg-white font-medium"
                    >
                      <option value="Admission Inquiry">Admission &amp; Entrance Inquiry (BBA, BBS, BCA, +2)</option>
                      <option value="Scholarship Application">Scholarship &amp; Financial Aid</option>
                      <option value="Hostel & Transport">Hostel Accommodations &amp; Bus Routes</option>
                      <option value="Academic Verification">Transcript &amp; Character Certificate Verification</option>
                      <option value="Career & Placement">Career Opportunities &amp; Placements</option>
                      <option value="Other">Other Query</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message / Question *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Write your message or question here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#091b36] hover:bg-blue-900 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-md uppercase tracking-wider text-xs sm:text-sm"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>Send Message to Nobel Administration</span>
                  </button>
                </form>
              )}
            </div>

            {/* Map & Direction Details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-xs sm:text-sm">Bardibas-4, Mahottari Campus Map</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Bardibas+Mahottari+Nepal"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Stylized Google Map Graphic */}
                <div className="h-64 sm:h-72 bg-slate-100 relative">
                  <svg className="w-full h-full object-cover" viewBox="0 0 400 240">
                    <rect width="400" height="240" fill="#e2e8f0" />
                    {/* Roads */}
                    <path d="M 0,90 Q 200,110 400,80" stroke="#cbd5e1" strokeWidth="22" fill="none" />
                    <path d="M 120,0 L 160,240" stroke="#ffffff" strokeWidth="14" fill="none" />
                    <path d="M 0,160 L 400,140" stroke="#fef08a" strokeWidth="18" fill="none" /> {/* Highway */}
                    <path d="M 280,0 L 290,240" stroke="#ffffff" strokeWidth="12" fill="none" />
                    
                    {/* Labels */}
                    <text x="30" y="50" fontSize="12" fill="#475569" fontWeight="bold">Bardibas Chowk</text>
                    <text x="300" y="190" fontSize="11" fill="#64748b">Sindhuli Highway Exit</text>
                    <text x="30" y="195" fontSize="11" fill="#64748b">Janakpur Road</text>
                    
                    {/* College Pin */}
                    <g transform="translate(230, 105)">
                      <circle cx="0" cy="0" r="14" fill="#ef4444" opacity="0.2" className="animate-ping" />
                      <path
                        d="M 0,-24 C -10,-24 -16,-16 -16,-6 C -16,6 0,20 0,20 C 0,20 16,6 16,-6 C 16,-16 10,-24 0,-24 Z"
                        fill="#ef4444"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <circle cx="0" cy="-8" r="5" fill="#ffffff" />
                    </g>
                    
                    <rect x="180" y="132" width="160" height="24" rx="4" fill="#ffffff" stroke="#ef4444" strokeWidth="1.2" />
                    <text x="190" y="148" fontSize="10" fill="#ef4444" fontWeight="bold">Nobel Multiple College</text>
                  </svg>
                </div>
                
                <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                  <span className="font-bold text-slate-800 block">How to reach our campus:</span>
                  <p>
                    Conveniently located 500 meters from Bardibas Central Chowk along the main highway, accessible via local auto-rickshaws, public buses, and Nobel College express bus routes.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
