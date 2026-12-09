import React, { useState } from 'react';
import { X, CheckCircle2, Award, FileText, ArrowRight, ArrowLeft, Printer, Download, Sparkles, Building } from 'lucide-react';
import { AdmissionFormData } from '../types';
import { PROGRAMS } from '../data/mockData';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgramCode?: string;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({
  isOpen,
  onClose,
  defaultProgramCode,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const [formData, setFormData] = useState<AdmissionFormData>({
    fullName: '',
    dob: '',
    gender: 'Male',
    email: '',
    phone: '',
    parentName: '',
    parentPhone: '',
    permanentAddress: 'Bardibas, Mahottari',
    temporaryAddress: '',
    programChoice: defaultProgramCode || 'BBA',
    previousSchool: '',
    previousGpa: '3.45',
    passedYear: '2080',
    scholarshipCategory: 'Merit-Based (Board Score)',
    agreeTerms: true,
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
    } else if (step === 3) {
      // Generate unique application ID
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const generatedId = `NMC-2081-${randomNum}`;
      setSubmittedId(generatedId);
      setStep(4);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const selectedProgram = PROGRAMS.find(
    (p) => p.code.toLowerCase() === formData.programChoice.toLowerCase() || p.id === formData.programChoice
  ) || PROGRAMS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-6 flex flex-col relative text-slate-800">
        
        {/* Modal Header */}
        <div className="bg-[#091b36] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xl">
              N
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-display">Nobel Multiple College - Online Admission</h2>
              <p className="text-xs text-amber-300">Academic Session 2081/082 (TU &amp; NEB)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Steps Progress Indicator */}
        {step < 4 && (
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3">
            <div className="flex items-center justify-between max-w-md mx-auto text-xs font-semibold">
              <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-blue-900' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-blue-900 text-white' : 'bg-slate-300 text-slate-700'}`}>1</span>
                <span>Personal</span>
              </div>
              <div className="w-8 h-[2px] bg-slate-300" />
              <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-blue-900' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-blue-900 text-white' : 'bg-slate-300 text-slate-700'}`}>2</span>
                <span>Academic</span>
              </div>
              <div className="w-8 h-[2px] bg-slate-300" />
              <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-blue-900' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-blue-900 text-white' : 'bg-slate-300 text-slate-700'}`}>3</span>
                <span>Scholarship</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Form Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {step === 1 && (
            <form id="step-1-form" onSubmit={handleNext} className="space-y-4 text-xs sm:text-sm">
              <div className="border-b border-slate-100 pb-2">
                <h3 className="font-bold text-slate-900 text-sm">Step 1: Student Information</h3>
                <p className="text-slate-500 text-xs">Enter your primary biographical and contact coordinates.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name (as in SEE / +2 Certificate) *
                </label>
                <input
                  type="text"
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 focus:ring-1 focus:ring-blue-900 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date of Birth (BS / AD) *</label>
                  <input
                    type="date"
                    required
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Student Phone Number *</label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98XXXXXXXX"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Father / Mother name"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Guardian Phone *</label>
                  <input
                    type="tel"
                    required
                    name="parentPhone"
                    value={formData.parentPhone}
                    onChange={handleChange}
                    placeholder="98XXXXXXXX"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Permanent Address *</label>
                <input
                  type="text"
                  required
                  name="permanentAddress"
                  value={formData.permanentAddress}
                  onChange={handleChange}
                  placeholder="Municipality/Ward, District, Province"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                />
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  className="bg-[#091b36] hover:bg-blue-900 text-white font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 text-xs sm:text-sm"
                >
                  <span>Continue to Academic Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form id="step-2-form" onSubmit={handleNext} className="space-y-4 text-xs sm:text-sm">
              <div className="border-b border-slate-100 pb-2">
                <h3 className="font-bold text-slate-900 text-sm">Step 2: Program Choice &amp; Prior Qualifications</h3>
                <p className="text-slate-500 text-xs">Select your intended major at Nobel Multiple College.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Intended Academic Program *</label>
                <select
                  name="programChoice"
                  value={formData.programChoice}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:border-blue-900 outline-none bg-amber-50"
                >
                  <option value="BBA">BBA - Bachelor of Business Administration (TU, 4 Yrs)</option>
                  <option value="BBS">BBS - Bachelor of Business Studies (TU, 4 Yrs)</option>
                  <option value="BCA">BCA - Bachelor of Computer Application (TU, 4 Yrs)</option>
                  <option value="+2 Programs">+2 Science / Management / Humanities / Education (NEB, 2 Yrs)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Previous School / College Name *</label>
                  <input
                    type="text"
                    required
                    name="previousSchool"
                    value={formData.previousSchool}
                    onChange={handleChange}
                    placeholder="e.g. Bardibas Higher Secondary School"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">SEE / +2 GPA or Percentage *</label>
                  <input
                    type="text"
                    required
                    name="previousGpa"
                    value={formData.previousGpa}
                    onChange={handleChange}
                    placeholder="e.g. 3.65 GPA or 78%"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Passed Year (BS) *</label>
                  <select
                    name="passedYear"
                    value={formData.passedYear}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none bg-white"
                  >
                    <option value="2081">2081 BS (Recent)</option>
                    <option value="2080">2080 BS</option>
                    <option value="2079">2079 BS</option>
                    <option value="2078">2078 BS or Earlier</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hostel Facility Required?</label>
                  <select className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none bg-white">
                    <option value="no">No (Day Scholar / Local)</option>
                    <option value="yes_boys">Yes (Boys Hostel)</option>
                    <option value="yes_girls">Yes (Girls Hostel)</option>
                    <option value="transport">College Bus Route Only</option>
                  </select>
                </div>
              </div>

              {/* Selected Program Quick Overview */}
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs space-y-1">
                <div className="font-bold text-blue-900 flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-blue-700" />
                  <span>{selectedProgram.code} Program Fast-Facts</span>
                </div>
                <p className="text-slate-600">{selectedProgram.description}</p>
                <div className="flex gap-4 pt-1 font-medium text-slate-700">
                  <span>Duration: {selectedProgram.duration}</span>
                  <span>Affiliation: {selectedProgram.affiliation}</span>
                </div>
              </div>

              <div className="flex justify-between pt-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="border border-slate-300 text-slate-700 font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 text-xs sm:text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="bg-[#091b36] hover:bg-blue-900 text-white font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 text-xs sm:text-sm"
                >
                  <span>Continue to Scholarship</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form id="step-3-form" onSubmit={handleNext} className="space-y-4 text-xs sm:text-sm">
              <div className="border-b border-slate-100 pb-2">
                <h3 className="font-bold text-slate-900 text-sm">Step 3: Scholarship Schemes &amp; Submission</h3>
                <p className="text-slate-500 text-xs">Nobel Multiple College provides up to 100% tuition scholarships.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Scholarship Scheme Applied *</label>
                <select
                  name="scholarshipCategory"
                  value={formData.scholarshipCategory}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:border-blue-900 outline-none bg-white font-medium"
                >
                  <option value="Merit-Based (Board Score)">Merit Scholarship (Based on SEE / +2 Board Marks)</option>
                  <option value="Entrance Rank Top 10">Nobel College CMAT / Entrance Topper (100% Tuition Waiver)</option>
                  <option value="Dalit / Janajati / Madhesi Quota">Inclusive Quota (Madhesi / Dalit / Janajati / Marginalized)</option>
                  <option value="Economically Weaker Section (EWS)">Need-Based Financial Aid (Low Income / Remote Area)</option>
                  <option value="Sports & Extracurricular">Sports Excellence / National Player Quota</option>
                  <option value="General Regular Admission">None (Self-Financed Regular Seat)</option>
                </select>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs space-y-1.5 text-amber-950">
                <div className="font-bold flex items-center gap-1.5 text-amber-900">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>Scholarship Criteria Reminder:</span>
                </div>
                <p>
                  Applicants claiming 100% or 50% merit concessions must present original transcripts and character certificates at the college verification desk in Bardibas before the announced deadlines.
                </p>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 text-blue-900 rounded border-slate-300 focus:ring-blue-900"
                  />
                  <span className="text-xs text-slate-600">
                    I declare that all details provided in this online application are true and correct. I agree to abide by the rules and code of conduct of Nobel Multiple College, Bardibas.
                  </span>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="border border-slate-300 text-slate-700 font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 text-xs sm:text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={!formData.agreeTerms}
                  className="bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 font-black px-6 py-2.5 rounded-lg flex items-center gap-2 text-xs sm:text-sm shadow-md disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Submit Application Now</span>
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 font-display">Application Successfully Received!</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Thank you, <strong className="text-slate-800">{formData.fullName || 'Applicant'}</strong>. Your application has been logged into the admissions portal.
                </p>
              </div>

              {/* Application ID Card */}
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-4 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-semibold">APPLICATION TRACKING ID</span>
                  <span className="font-mono font-bold text-blue-900 text-sm">{submittedId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Program Applied:</span>
                  <span className="font-bold text-slate-800">{formData.programChoice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Candidate Name:</span>
                  <span className="font-bold text-slate-800">{formData.fullName || 'Student'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Category / Quota:</span>
                  <span className="font-medium text-slate-800">{formData.scholarshipCategory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status:</span>
                  <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold text-[10px]">
                    Pending Document Verification
                  </span>
                </div>
              </div>

              {/* Instructions */}
              <div className="text-xs text-slate-500 max-w-md mx-auto text-left bg-blue-50 p-3 rounded-lg border border-blue-100">
                <p className="font-semibold text-blue-900 mb-1">What to do next?</p>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 text-[11px]">
                  <li>Bring your tracking ID and photocopy of certificates to Nobel Admissions Desk, Bardibas-4.</li>
                  <li>Our admissions officer will also reach you at <strong>{formData.phone || 'your phone number'}</strong> within 24 hours.</li>
                </ol>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-[#091b36] hover:bg-blue-900 text-white font-bold px-5 py-2 rounded-lg text-xs"
                >
                  Close &amp; Return
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
