import React, { useState } from 'react';
import { 
  Award, 
  User, 
  Mail, 
  CheckCircle2, 
  Printer, 
  Plus
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUserProgress } from '../context/UserProgressContext';
import { certificationsData } from '../data/certifications';

export const MyProfile: React.FC = () => {
  const { isHindi } = useLanguage();
  const {
    userProfile,
    updateUserProfile,
    addEnrolledCertification,
    mockResults,
    cpeRecords,
    completedFlashcards,
    errorLogs
  } = useUserProgress();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(userProfile.name);
  const [editEmail, setEditEmail] = useState(userProfile.email);

  const [showEnrollForm, setShowEnrollForm] = useState(false);
  const [enrollCertId, setEnrollCertId] = useState('ca');
  const [enrollLevel, setEnrollLevel] = useState('Intermediate');
  const [enrollRegNo, setEnrollRegNo] = useState('');
  const [enrollTargetDate, setEnrollTargetDate] = useState('2027-05-15');

  const handlePrint = () => {
    window.print();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editEmail.trim()) return;
    updateUserProfile({ name: editName.trim(), email: editEmail.trim() });
    setIsEditingProfile(false);
  };

  const handleAddEnrollment = (e: React.FormEvent) => {
    e.preventDefault();
    addEnrolledCertification({
      certificationId: enrollCertId,
      currentLevel: enrollLevel.trim() || 'Active Stage',
      registrationNumber: enrollRegNo.trim() || undefined,
      examTargetDate: enrollTargetDate || undefined,
      status: 'Preparing',
    });
    setEnrollRegNo('');
    setShowEnrollForm(false);
  };

  const totalMocksTaken = mockResults.length;
  const avgMockScore = totalMocksTaken > 0
    ? Math.round(mockResults.reduce((acc, m) => acc + m.accuracyPercentage, 0) / totalMocksTaken)
    : 0;
  const totalCpeHours = cpeRecords.reduce((acc, r) => acc + r.hoursEarned, 0);
  const unresolvedErrors = errorLogs.filter(e => !e.resolved).length;
  const initials = userProfile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() || '')
    .join('') || 'CA';

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Award className="w-4 h-4" />
            <span>{isHindi ? 'पेशेवर क्रेडेंशियल पोर्टफोलियो' : 'Verified Professional Portfolio'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
            {isHindi ? 'मेरा सर्टिफिकेशन प्रोफाइल' : 'My Certification Profile & Standing'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {isHindi
              ? 'आपके पंजीकृत प्रमाणपत्र, परीक्षा परिणाम, सतत व्यावसायिक शिक्षा (CPE) एवं तैयारी की समग्र रिपोर्ट।'
              : 'Consolidated record of active professional qualifications, mock exam scores, and statutory CPE compliance.'}
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs rounded-xl shadow-xs transition-all shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>{isHindi ? 'पोर्टफोलियो प्रिंट / PDF' : 'Print / Export PDF'}</span>
        </button>
      </div>

      {/* Profile Overview Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xl sm:text-2xl font-black shadow-md shrink-0">
              {initials}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {userProfile.name}
              </h2>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{userProfile.email}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              Active Candidate / Practitioner
            </span>
            <button
              onClick={() => {
                setEditName(userProfile.name);
                setEditEmail(userProfile.email);
                setIsEditingProfile(!isEditingProfile);
              }}
              className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1"
            >
              <User className="w-3.5 h-3.5" />
              <span>{isHindi ? 'प्रोफ़ाइल संपादित करें' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>

        {isEditingProfile && (
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700 text-xs">
            <input
              type="text"
              value={editName}
              onChange={e => setEditName(e.target.value)}
              placeholder={isHindi ? 'पूरा नाम' : 'Full Name'}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
              required
            />
            <input
              type="email"
              value={editEmail}
              onChange={e => setEditEmail(e.target.value)}
              placeholder={isHindi ? 'ईमेल' : 'Email Address'}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
              required
            />
            <div className="flex gap-2">
              <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl">
                {isHindi ? 'सहेजें' : 'Save'}
              </button>
              <button type="button" onClick={() => setIsEditingProfile(false)} className="px-3 py-2 bg-slate-700 text-slate-300 rounded-xl">
                {isHindi ? 'रद्द' : 'Cancel'}
              </button>
            </div>
          </form>
        )}

        {/* Global Progress Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-slate-800 text-center text-xs">
          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
            <span className="text-slate-400 block">{isHindi ? 'सक्रिय नामांकन' : 'Enrolled'}</span>
            <span className="text-2xl font-black text-white font-mono mt-1 block">
              {userProfile.enrolledCertifications.length}
            </span>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
            <span className="text-slate-400 block">{isHindi ? 'मॉक टेस्ट' : 'Mocks Taken'}</span>
            <span className="text-2xl font-black text-amber-400 font-mono mt-1 block">
              {totalMocksTaken}
            </span>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
            <span className="text-slate-400 block">{isHindi ? 'औसत सटीकता' : 'Avg Accuracy'}</span>
            <span className="text-2xl font-black text-emerald-400 font-mono mt-1 block">
              {avgMockScore}%
            </span>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
            <span className="text-slate-400 block">{isHindi ? 'कंठस्थ कार्ड' : 'Mastered Cards'}</span>
            <span className="text-2xl font-black text-blue-400 font-mono mt-1 block">
              {completedFlashcards.length}
            </span>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
            <span className="text-slate-400 block">{isHindi ? 'अर्जित CPE घंटे' : 'CPE Hours'}</span>
            <span className="text-2xl font-black text-purple-400 font-mono mt-1 block">
              {totalCpeHours}h
            </span>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
            <span className="text-slate-400 block">{isHindi ? 'असुधरी त्रुटियां' : 'Open Errors'}</span>
            <span className="text-2xl font-black text-rose-400 font-mono mt-1 block">
              {unresolvedErrors}
            </span>
          </div>
        </div>
      </div>

      {/* Enrolled Certifications List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>{isHindi ? 'पंजीकृत एवं लक्षित प्रमाणपत्र' : 'Active Credential Registrations'}</span>
          </h3>
          <button
            onClick={() => setShowEnrollForm(!showEnrollForm)}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>{isHindi ? 'प्रमाणपत्र जोड़ें' : 'Add Target Credential'}</span>
          </button>
        </div>

        {showEnrollForm && (
          <form onSubmit={handleAddEnrollment} className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-blue-200 dark:border-blue-900 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <select
              value={enrollCertId}
              onChange={e => setEnrollCertId(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold"
            >
              {certificationsData.map(c => (
                <option key={c.id} value={c.id}>{c.acronym} — {c.name}</option>
              ))}
            </select>
            <input
              type="text"
              value={enrollLevel}
              onChange={e => setEnrollLevel(e.target.value)}
              placeholder={isHindi ? 'स्तर (जैसे Level I)' : 'Current Level'}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <input
              type="text"
              value={enrollRegNo}
              onChange={e => setEnrollRegNo(e.target.value)}
              placeholder={isHindi ? 'पंजीकरण सं. (वैकल्पिक)' : 'Reg. No (Optional)'}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
            />
            <input
              type="date"
              value={enrollTargetDate}
              onChange={e => setEnrollTargetDate(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
            />
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl">
              {isHindi ? 'सहेजें' : 'Add to Portfolio'}
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {userProfile.enrolledCertifications.map(item => {
            const cert = certificationsData.find(c => c.id === item.certificationId);
            if (!cert) return null;

            return (
              <div
                key={item.certificationId}
                className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ backgroundColor: cert.badgeColor }}
                    >
                      {cert.acronym}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-slate-500">{cert.institute}</p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl">
                  <div>
                    <span className="text-slate-400 block">{isHindi ? 'वर्तमान स्तर' : 'Current Level'}:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.currentLevel}</span>
                  </div>
                  {item.registrationNumber && (
                    <div>
                      <span className="text-slate-400 block">{isHindi ? 'पंजीकरण संख्या' : 'Registration No'}:</span>
                      <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{item.registrationNumber}</span>
                    </div>
                  )}
                  {item.examTargetDate && (
                    <div className="col-span-2">
                      <span className="text-slate-400 block">{isHindi ? 'लक्षित परीक्षा' : 'Target Exam Date'}:</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">{item.examTargetDate}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mock Tests History */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          {isHindi ? 'मॉक टेस्ट इतिहास' : 'Official Mock Test History'}
        </h3>

        {mockResults.length === 0 ? (
          <p className="text-xs text-slate-500">
            {isHindi ? 'अभी तक कोई मॉक टेस्ट नहीं लिया गया।' : 'No mock tests completed yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase">
                  <th className="py-2.5 min-w-[80px]">Date</th>
                  <th className="py-2.5 min-w-[160px]">Test Title</th>
                  <th className="py-2.5 min-w-[80px]">Score</th>
                  <th className="py-2.5 min-w-[70px]">Accuracy</th>
                  <th className="py-2.5 min-w-[70px]">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {mockResults.map(m => (
                  <tr key={m.id}>
                    <td className="py-2.5 font-mono text-slate-500">
                      {new Date(m.timestamp).toLocaleDateString()}
                    </td>
                    <td className="py-2.5 font-bold text-slate-900 dark:text-slate-100">
                      {m.testTitle}
                    </td>
                    <td className="py-2.5 font-mono font-bold text-blue-600">
                      {m.marksObtained} / {m.totalMarks}
                    </td>
                    <td className="py-2.5 font-mono font-bold text-emerald-600">
                      {m.accuracyPercentage}%
                    </td>
                    <td className="py-2.5 font-mono text-slate-500">
                      {Math.floor(m.timeSpentSeconds / 60)}m {m.timeSpentSeconds % 60}s
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
