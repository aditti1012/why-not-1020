import React, { useState } from 'react';
import { CheckCircle, Circle, Upload, AlertCircle, ChevronRight, Home, FileText, CreditCard, Save, Camera, HelpCircle, Phone, Mail, MessageCircle, Download, Shield, Award } from 'lucide-react';

export default function NSPRedesign() {
  const [currentStep, setCurrentStep] = useState(1);
  const [savedProgress, setSavedProgress] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState({});

  const steps = [
    { id: 1, name: 'Basic Information', icon: Home },
    { id: 2, name: 'Document Upload', icon: FileText },
    { id: 3, name: 'Bank Details', icon: CreditCard },
    { id: 4, name: 'Review & Submit', icon: CheckCircle }
  ];

  const handleDocUpload = (docType) => {
    setUploadedDocs(prev => ({ ...prev, [docType]: true }));
  };

  const handleSave = () => {
    setSavedProgress(true);
    setTimeout(() => setSavedProgress(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <Award className="text-orange-600" size={28} />
              </div>
              <div>
                <h1 className="text-xl font-bold">National Scholarship Portal</h1>
                <p className="text-xs text-blue-200">Ministry of Education, Government of India</p>
              </div>
            </div>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-all shadow-md"
            >
              <Save size={18} />
              {savedProgress ? 'Saved Successfully' : 'Save Draft'}
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Home</span>
            <ChevronRight size={14} />
            <span>Fresh Application</span>
            <ChevronRight size={14} />
            <span className="text-blue-900 font-medium">Step {currentStep}: {steps[currentStep - 1].name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Progress Stepper */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Application Progress</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Progress:</span>
              <span className="text-sm font-bold text-blue-900">{Math.round((currentStep / steps.length) * 100)}%</span>
            </div>
          </div>
          
          <div className="relative flex items-center">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = step.id < currentStep;
              const isCurrent = step.id === currentStep;
              
              return (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center flex-1 relative z-10">
                    <div 
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all border-4 bg-white ${
                        isCompleted ? 'border-green-500' :
                        isCurrent ? 'border-orange-500' :
                        'border-gray-300'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="text-green-500" size={28} />
                      ) : (
                        <StepIcon className={isCurrent ? 'text-orange-500' : 'text-gray-400'} size={24} />
                      )}
                    </div>
                    <span className={`text-xs mt-3 font-medium text-center max-w-24 ${
                      isCurrent ? 'text-blue-900' : isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {step.name}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-1 flex-1 -mx-2 mb-8 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              {currentStep === 1 && <BasicInfoStep />}
              {currentStep === 2 && <DocumentsStep uploadedDocs={uploadedDocs} onUpload={handleDocUpload} />}
              {currentStep === 3 && <BankDetailsStep />}
              {currentStep === 4 && <ReviewStep />}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-8 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className="px-8 py-3 text-blue-900 bg-white border-2 border-blue-900 rounded-lg hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all font-medium shadow-md"
                >
                  {currentStep === 4 ? 'Submit Application' : 'Save & Continue'}
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Help */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-5 border border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                  <HelpCircle className="text-white" size={20} />
                </div>
                <h3 className="font-bold text-blue-900">Help & Support</h3>
              </div>
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors group">
                  <Phone className="text-blue-600 group-hover:text-blue-700" size={18} />
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">0120-6619540</div>
                    <div className="text-xs text-gray-600">Helpline Number</div>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors group">
                  <Mail className="text-blue-600 group-hover:text-blue-700" size={18} />
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">Email Support</div>
                    <div className="text-xs text-gray-600">helpdesk@nsp.gov.in</div>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors group">
                  <MessageCircle className="text-blue-600 group-hover:text-blue-700" size={18} />
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">Live Chat</div>
                    <div className="text-xs text-gray-600">Mon-Fri, 9AM-6PM</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-5">
              <div className="flex items-start gap-2 mb-3">
                <AlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={20} />
                <h3 className="font-bold text-orange-900 text-sm">Important Guidelines</h3>
              </div>
              <ul className="space-y-2 text-xs text-orange-900">
                <li className="flex gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Fill all mandatory fields marked with asterisk (*)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Upload documents in PDF/JPG format (Max 5MB)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Keep your Aadhaar card ready for verification</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Application can be saved and completed later</span>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
                <Download size={16} />
                Download Resources
              </h3>
              <div className="space-y-2">
                <a href="#" className="block text-xs text-blue-700 hover:text-blue-900 hover:underline">
                  → User Manual (PDF)
                </a>
                <a href="#" className="block text-xs text-blue-700 hover:text-blue-900 hover:underline">
                  → Document Checklist
                </a>
                <a href="#" className="block text-xs text-blue-700 hover:text-blue-900 hover:underline">
                  → FAQ Document
                </a>
                <a href="#" className="block text-xs text-blue-700 hover:text-blue-900 hover:underline">
                  → Video Tutorial
                </a>
              </div>
            </div>

            {/* Language Selector */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Select Language</h3>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>English</option>
                <option>हिंदी (Hindi)</option>
                <option>বাংলা (Bengali)</option>
                <option>తెలుగు (Telugu)</option>
                <option>मराठी (Marathi)</option>
                <option>தமிழ் (Tamil)</option>
                <option>ગુજરાતી (Gujarati)</option>
                <option>ಕನ್ನಡ (Kannada)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-12 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Shield size={16} />
              <span>Secure Portal</span>
            </div>
            <div className="text-gray-400">
              © 2025 National Scholarship Portal. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BasicInfoStep() {
  return (
    <div>
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Information</h2>
        <p className="text-sm text-gray-600">Please provide your personal details as per official documents. All fields marked with <span className="text-red-600">*</span> are mandatory.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Full Name (As per School Records) <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
            <AlertCircle size={12} />
            Name should match your educational certificates exactly
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Date of Birth <span className="text-red-600">*</span>
          </label>
          <input 
            type="date" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Gender <span className="text-red-600">*</span>
          </label>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input 
            type="tel" 
            placeholder="10 digit mobile number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5">OTP will be sent to this number for verification</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>
          <input 
            type="email" 
            placeholder="your.email@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5">Optional but recommended for updates</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category <span className="text-red-600">*</span>
          </label>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
            <option value="">Select Category</option>
            <option>General</option>
            <option>OBC</option>
            <option>SC</option>
            <option>ST</option>
            <option>EWS</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            State/UT of Domicile <span className="text-red-600">*</span>
          </label>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
            <option value="">Select State/UT</option>
            <option>Andhra Pradesh</option>
            <option>Bihar</option>
            <option>Delhi</option>
            <option>Gujarat</option>
            <option>Karnataka</option>
            <option>Maharashtra</option>
            <option>Tamil Nadu</option>
            <option>Uttar Pradesh</option>
            <option>West Bengal</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Aadhaar Number <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            placeholder="XXXX-XXXX-XXXX"
            maxLength="14"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
            <Shield size={12} />
            Your Aadhaar is safe and encrypted. Required for DBT payments.
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> Ensure all information matches your official documents. Any mismatch may lead to application rejection.
        </p>
      </div>
    </div>
  );
}

function DocumentsStep({ uploadedDocs, onUpload }) {
  const docs = [
    { id: 'photo', name: 'Passport Size Photograph', required: true, format: 'JPG/PNG, Max 200KB', tip: 'Recent passport-size photo with white background' },
    { id: 'aadhaar', name: 'Aadhaar Card', required: true, format: 'PDF/JPG, Max 2MB', tip: 'Clear copy of your Aadhaar card (both sides)' },
    { id: 'income', name: 'Income Certificate', required: true, format: 'PDF/JPG, Max 2MB', tip: 'Issued by competent authority (valid for current year)' },
    { id: 'caste', name: 'Caste Certificate', required: false, format: 'PDF/JPG, Max 2MB', tip: 'Required only for SC/ST/OBC categories' },
    { id: 'marksheet', name: 'Previous Year Marksheet', required: true, format: 'PDF/JPG, Max 2MB', tip: 'Latest educational qualification certificate' },
    { id: 'domicile', name: 'Domicile Certificate', required: true, format: 'PDF/JPG, Max 2MB', tip: 'Proof of permanent residence in the state' }
  ];

  return (
    <div>
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Document Upload</h2>
        <p className="text-sm text-gray-600">Upload clear, legible copies of required documents. Ensure file size is within limits.</p>
      </div>

      <div className="space-y-4">
        {docs.map(doc => (
          <div key={doc.id} className="border-2 border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors bg-gray-50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                  {doc.required && (
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded font-medium">
                      Required
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600 mb-1">{doc.tip}</p>
                <p className="text-xs text-gray-500 font-medium">{doc.format}</p>
              </div>
              <div className="ml-4">
                {uploadedDocs[doc.id] ? (
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="text-green-600" size={28} />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                    <Circle className="text-gray-400" size={28} />
                  </div>
                )}
              </div>
            </div>
            
            {!uploadedDocs[doc.id] ? (
              <div className="flex gap-3">
                <button
                  onClick={() => onUpload(doc.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                  <Upload size={18} />
                  Choose File
                </button>
                <button
                  onClick={() => onUpload(doc.id)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
                >
                  <Camera size={18} />
                  Capture
                </button>
              </div>
            ) : (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
                <span className="text-sm text-green-800 font-medium flex items-center gap-2">
                  <CheckCircle size={16} />
                  Document uploaded successfully
                </span>
                <button className="text-sm text-blue-700 hover:text-blue-900 font-medium hover:underline">
                  Replace
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-5 bg-orange-50 border-2 border-orange-200 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-orange-900">
            <strong className="block mb-1">Document Guidelines:</strong>
            <ul className="space-y-1 text-xs">
              <li>• All documents must be clear and readable</li>
              <li>• Self-attested copies are acceptable</li>
              <li>• Mobile camera photos are allowed if clear</li>
              <li>• Documents in regional languages must have English translation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function BankDetailsStep() {
  return (
    <div>
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Bank Account Details</h2>
        <p className="text-sm text-gray-600">Scholarship amount will be directly transferred to this bank account via DBT (Direct Benefit Transfer).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Account Holder Name <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            placeholder="Name as per bank passbook"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5">Must exactly match the name on your passbook/cheque</p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Bank Account Number <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            placeholder="Enter account number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Re-enter Account Number <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            placeholder="Confirm account number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5">Double-check to avoid payment failures</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            IFSC Code <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            placeholder="e.g., SBIN0001234"
            maxLength="11"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm uppercase"
          />
          <p className="text-xs text-gray-500 mt-1.5">11-character code from passbook/cheque</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Bank Name
          </label>
          <input 
            type="text" 
            placeholder="Auto-populated from IFSC"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-sm"
            disabled
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Branch Name
          </label>
          <input 
            type="text" 
            placeholder="Auto-populated from IFSC"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-sm"
            disabled
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Account Type <span className="text-red-600">*</span>
          </label>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
            <option value="">Select Account Type</option>
            <option>Savings Account</option>
            <option>Current Account</option>
          </select>
        </div>
      </div>

      <div className="mt-6 p-5 bg-blue-50 border-2 border-blue-200 rounded-lg">
        <div className="flex items-start gap-3">
          <Shield className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-blue-900">
            <strong className="block mb-1">Important Information:</strong>
            <ul className="space-y-1 text-xs">
              <li>• Account must be active and operational</li>
              <li>• Joint accounts are not permitted</li>
              <li>• Ensure Aadhaar is linked with your bank account</li>
              <li>• Account holder name should match applicant's name</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-900">
          <strong>Don't have a bank account?</strong> You can open one at any bank branch with Aadhaar and school ID. Many banks offer zero-balance student accounts.
        </p>
      </div>
    </div>
  );
}

function ReviewStep() {
  return (
    <div>
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit Application</h2>
        <p className="text-sm text-gray-600">Please verify all details carefully before final submission. You can edit any section if needed.</p>
      </div>

      <div className="space-y-4">
        <ReviewSection 
          title="Personal Information"
          icon={Home}
          items={[
            { label: 'Full Name', value: 'Rajesh Kumar Singh' },
            { label: 'Date of Birth', value: '15/08/2005' },
            { label: 'Gender', value: 'Male' },
            { label: 'Mobile Number', value: '+91 98765 43210' },
            { label: 'Email', value: 'rajesh.kumar@email.com' },
            { label: 'Category', value: 'OBC' },
            { label: 'State/UT', value: 'Uttar Pradesh' },
            { label: 'Aadhaar Number', value: 'XXXX-XXXX-5678' }
          ]}
          step={1}
        />

        <ReviewSection 
          title="Uploaded Documents"
          icon={FileText}
          items={[
            { label: 'Passport Size Photo', value: 'Uploaded', status: 'complete' },
            { label: 'Aadhaar Card', value: 'Uploaded', status: 'complete' },
            { label: 'Income Certificate', value: 'Uploaded', status: 'complete' },
            { label: 'Caste Certificate', value: 'Uploaded', status: 'complete' },
            { label: 'Previous Marksheet', value: 'Uploaded', status: 'complete' },
            { label: 'Domicile Certificate', value: 'Uploaded', status: 'complete' }
          ]}
          step={2}
        />

        <ReviewSection 
          title="Bank Account Details"
          icon={CreditCard}
          items={[
            { label: 'Account Holder Name', value: 'Rajesh Kumar Singh' },
            { label: 'Account Number', value: 'XXXX XXXX XXXX 1234' },
            { label: 'IFSC Code', value: 'SBIN0001234' },
            { label: 'Bank Name', value: 'State Bank of India' },
            { label: 'Branch Name', value: 'Lucknow Main Branch' },
            { label: 'Account Type', value: 'Savings Account' }
          ]}
          step={3}
        />
      </div>

      <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg">
        <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
          <CheckCircle size={20} />
          What Happens After Submission?
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
            <div className="text-sm text-green-900">
              <strong>Acknowledgement Receipt:</strong> You'll receive an application number via SMS & email immediately
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
            <div className="text-sm text-green-900">
              <strong>Document Verification:</strong> Your documents will be verified by the concerned authority (7-15 working days)
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
            <div className="text-sm text-green-900">
              <strong>Status Updates:</strong> You'll receive SMS updates at every stage of your application
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">4</div>
            <div className="text-sm text-green-900">
              <strong>Scholarship Disbursement:</strong> If approved, amount will be credited directly to your bank account via DBT
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-orange-50 border-2 border-orange-200 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-orange-900">
            <strong>Declaration:</strong> By submitting this application, I hereby declare that all information provided is true and correct to the best of my knowledge. I understand that any false information may lead to rejection and legal consequences.
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <input type="checkbox" id="terms" className="mt-1" />
        <label htmlFor="terms" className="text-sm text-gray-700">
          I have read and understood all the terms and conditions. I accept the declaration mentioned above and authorize NSP to verify my details with concerned authorities.
        </label>
      </div>
    </div>
  );
}

function ReviewSection({ title, icon: Icon, items, step }) {
  return (
    <div className="border-2 border-gray-200 rounded-lg p-5 bg-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Icon className="text-blue-700" size={20} />
          </div>
          <h3 className="font-bold text-gray-900">{title}</h3>
        </div>
        <button className="text-sm text-blue-700 hover:text-blue-900 font-medium hover:underline flex items-center gap-1">
          Edit
          <ChevronRight size={14} />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm py-2 border-b border-gray-100">
            <span className="text-gray-600 font-medium">{item.label}:</span>
            <span className={`font-semibold ${
              item.status === 'complete' ? 'text-green-600' :
              item.status === 'na' ? 'text-gray-400' :
              'text-gray-900'
            }`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}