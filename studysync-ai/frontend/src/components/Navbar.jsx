// frontend/src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  Compass,
  Bell,
  Sparkles,
  Calendar,
  LogOut,
  User,
  CheckCircle2,
  Cpu,
  Edit3,
  X,
  Check,
  GraduationCap,
  ChevronDown,
  BookOpen,
  PlusCircle,
  Layers,
  ArrowRight,
  Users,
  Heart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';
import { fetchFromApi } from '../api';

export default function Navbar({ onToggleSidebar }) {
  const { user, setUser, logout, updateProfile } = useAuth();
  const {
    syllabusList,
    activeSyllabusId,
    activeSyllabus,
    switchSubject,
    loadingCurriculum
  } = useCurriculum();

  const navigate = useNavigate();
  const location = useLocation();

  const [targetDate, setTargetDate] = useState('Nov 20, 2026');
  const [showSubjectMenu, setShowSubjectMenu] = useState(false);
  const [showStudentMenu, setShowStudentMenu] = useState(false);
  const [studentsList, setStudentsList] = useState([]);
  const [subjectSearch, setSubjectSearch] = useState('');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const subjectMenuRef = useRef(null);
  const studentMenuRef = useRef(null);

  // Profile edit form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || 'Student',
    branch: user?.branch || user?.grade || 'Class 12 PCM / Competitive',
    semester: user?.semester || user?.grade || 'Senior Secondary',
    targetExam: user?.targetExam || 'IIT-JEE & Board Exams',
    targetDate: user?.targetDate || '2026-11-20'
  });

  // Load students list on mount
  useEffect(() => {
    async function loadStudents() {
      try {
        const res = await fetchFromApi('/auth/students');
        if (res && res.students) {
          setStudentsList(res.students);
        }
      } catch (e) {
        console.warn('Could not load student personas:', e);
      }
    }
    loadStudents();
  }, []);

  // Sync profile form when user changes
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || 'Student',
        branch: user.branch || user.grade || 'Science Stream / Competitive',
        semester: user.semester || user.grade || 'Senior Tier',
        targetExam: user.targetExam || 'Competitive Exam',
        targetDate: user.targetDate || '2026-11-20'
      });
      if (user.targetDate) setTargetDate(user.targetDate);
    }
  }, [user]);

  // Click outside listener for dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (subjectMenuRef.current && !subjectMenuRef.current.contains(event.target)) {
        setShowSubjectMenu(false);
      }
      if (studentMenuRef.current && !studentMenuRef.current.contains(event.target)) {
        setShowStudentMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSubject = async (sylId) => {
    setShowSubjectMenu(false);
    await switchSubject(sylId);
  };

  const handleSelectStudent = async (std) => {
    setShowStudentMenu(false);
    try {
      const res = await fetchFromApi(`/auth/students/switch/${std.id}`, { method: 'POST' });
      if (res && res.user) {
        setUser(res.user);
        localStorage.setItem('studysync_user', JSON.stringify(res.user));
      } else {
        setUser(std);
        localStorage.setItem('studysync_user', JSON.stringify(std));
      }
    } catch (e) {
      setUser(std);
      localStorage.setItem('studysync_user', JSON.stringify(std));
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    await updateProfile(profileForm);
    setShowProfileModal(false);
  };

  const activeSubjectName = activeSyllabus?.subjectName || 'Operating Systems (CS-503)';

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3 flex items-center justify-between shadow-xs">
        {/* Left: Mobile Toggle & Global Subject Dropdown */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg lg:hidden text-slate-600 hover:bg-slate-100 transition"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Interactive Subject / Curriculum Selector */}
          <div className="relative" ref={subjectMenuRef}>
            <button
              onClick={() => setShowSubjectMenu(!showSubjectMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50/80 hover:bg-blue-100/90 text-blue-900 border border-blue-200/90 transition text-xs font-semibold shadow-xs"
              title="Switch Active Subject or Syllabus"
            >
              <Compass className={`w-4 h-4 text-blue-600 shrink-0 ${loadingCurriculum ? 'animate-spin' : ''}`} />
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase tracking-wider text-blue-500 font-black leading-none">
                  Active GPS Route
                </span>
                <span className="font-bold truncate max-w-[170px] sm:max-w-xs text-blue-950">
                  {activeSubjectName}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-blue-500 ml-0.5 shrink-0" />
            </button>

            {/* Subject Dropdown Menu */}
            {showSubjectMenu && (
              <div className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-scale-in">
                <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Switch Active Syllabus / Subject
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold">
                    {syllabusList.length} Available
                  </span>
                </div>

                <div className="p-2 border-b border-slate-100">
                  <input
                    type="text"
                    value={subjectSearch}
                    onChange={(e) => setSubjectSearch(e.target.value)}
                    placeholder="Search subject or code..."
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>

                <div className="max-h-72 overflow-y-auto py-1">
                  {syllabusList
                    .filter((s) => {
                      if (!subjectSearch.trim()) return true;
                      const q = subjectSearch.toLowerCase();
                      return s.subjectName?.toLowerCase().includes(q) || s.code?.toLowerCase().includes(q);
                    })
                    .map((s, idx) => {
                    const isActive = s.id === activeSyllabusId;
                    return (
                      <button
                        key={`${s.id}_${idx}`}
                        onClick={() => handleSelectSubject(s.id)}
                        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between text-xs transition ${
                          isActive
                            ? 'bg-blue-50/90 text-blue-900 font-bold border-l-4 border-blue-600'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                              isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                          </div>
                          <div className="truncate">
                            <p className="truncate leading-tight font-medium">{s.subjectName}</p>
                            <p className="text-[10px] text-slate-400">
                              {s.code || 'Curriculum'} • {s.topics?.length || 0} Modules
                            </p>
                          </div>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 mt-1 border-t border-slate-100 px-3">
                  <button
                    onClick={() => {
                      setShowSubjectMenu(false);
                      navigate('/upload-syllabus');
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Upload / Add New Syllabus
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Target Exam Date Chip */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/60">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Target: <strong className="text-slate-800">{targetDate}</strong>
            </span>
          </div>
        </div>

        {/* Right: Persona Switcher, Readiness Badge, Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Student Profile Switcher Dropdown */}
          <div className="relative" ref={studentMenuRef}>
            <button
              onClick={() => setShowStudentMenu(!showStudentMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100/80 text-slate-800 border border-slate-200 hover:bg-slate-200/70 transition shadow-xs cursor-pointer"
              title="Switch Active Student Profile"
            >
              <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                {(user?.name || 'S').charAt(0)}
              </div>
              <span className="max-w-[100px] sm:max-w-[130px] truncate">{user?.name || 'Student'}</span>
              <ChevronDown className="w-3 h-3 text-slate-500 ml-0.5" />
            </button>

            {/* Student Dropdown Menu */}
            {showStudentMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-scale-in">
                <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Switch Student Profile
                  </span>
                  <button
                    onClick={() => {
                      setShowStudentMenu(false);
                      setShowProfileModal(true);
                    }}
                    className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="py-1 max-h-72 overflow-y-auto">
                  {(studentsList.length > 0
                    ? studentsList
                    : [
                        { id: 'std_aarav_jee', name: 'Aarav Singhania', branch: 'IIT-JEE (Mains & Adv)', targetExam: 'IIT-JEE 2027', readinessScore: 88 },
                        { id: 'std_diya_neet', name: 'Diya Sengupta', branch: 'NEET-UG Medical', targetExam: 'NEET-UG 2026', readinessScore: 91 },
                        { id: 'std_sneha_cbse', name: 'Sneha Rao', branch: 'CBSE Class 12 (PCM)', targetExam: 'CBSE Class 12 Board', readinessScore: 92 },
                        { id: 'std_manish_hbse', name: 'Manish Malik', branch: 'HBSE Class 10 Board', targetExam: 'Class 10 State Board', readinessScore: 86 },
                        { id: 'std_ananya_upsc', name: 'Ananya Deshmukh', branch: 'UPSC Civil Services', targetExam: 'UPSC CSE (IAS/IPS)', readinessScore: 87 },
                        { id: 'std_rohan_gate', name: 'Rohan Verma', branch: 'GATE CS Engineering', targetExam: 'GATE CS 2026', readinessScore: 85 },
                        { id: 'std_kabir_class5', name: 'Kabir Mehta', branch: 'Primary School (Class 5)', targetExam: 'Class 5 Annuals', readinessScore: 92 },
                        { id: 'std_vikram_ssc', name: 'Vikram Rathore', branch: 'SSC CGL / Govt', targetExam: 'SSC CGL 2026', readinessScore: 81 }
                      ]
                  ).map((std) => {
                    const isSelected = (user?.id === std.id) || (user?.name === std.name);
                    return (
                      <button
                        key={std.id}
                        onClick={() => handleSelectStudent(std)}
                        className={`w-full text-left px-3.5 py-2 flex items-center justify-between text-xs transition cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 text-blue-900 font-bold border-l-4 border-blue-600'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">{std.name}</p>
                          <p className="text-[10px] text-slate-400 truncate">
                            {std.branch || std.college} • {std.targetExam || 'Exam'}
                          </p>
                        </div>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 ml-2">
                          {std.readinessScore == null ? '—' : `${std.readinessScore}%`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 mt-1 border-t border-slate-100 px-3">
                  <button
                    onClick={() => {
                      setShowStudentMenu(false);
                      setShowProfileModal(true);
                    }}
                    className="w-full py-1.5 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                    Edit Profile Details
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Top Quick Link: Parent/Teacher Portal */}
          <Link
            to="/parent-teacher"
            title="Parent & Teacher Oversight Dashboard"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition border border-blue-200/60"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Parent/Teacher</span>
          </Link>

          {/* Readiness Meter Badge */}
          <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-xl bg-slate-900 text-white shadow-sm shrink-0">
            <div className="text-right">
              <p className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Readiness</p>
              <p className="text-xs font-black text-emerald-400">
                {user?.readinessScore == null ? 'Not assessed' : `${user.readinessScore}%`}
              </p>
            </div>
            <div className="w-6 h-6 rounded-full bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-[10px] font-bold text-blue-300">
              GPS
            </div>
          </div>

          {user ? (
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              title="Sign Out"
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                to="/login"
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Student Personalization Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-slate-900">
                    Customize Student Persona
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tailor StudySync AI to any student identity & academic goals
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowProfileModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Student Name
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="e.g. Rahul Kumar, Ananya Sharma, David Chen"
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Department / Branch
                  </label>
                  <input
                    type="text"
                    value={profileForm.branch}
                    onChange={(e) => setProfileForm({ ...profileForm, branch: e.target.value })}
                    placeholder="e.g. Computer Science"
                    className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Semester
                  </label>
                  <input
                    type="text"
                    value={profileForm.semester}
                    onChange={(e) => setProfileForm({ ...profileForm, semester: e.target.value })}
                    placeholder="e.g. 5th Semester"
                    className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Exam
                </label>
                <input
                  type="text"
                  value={profileForm.targetExam}
                  onChange={(e) => setProfileForm({ ...profileForm, targetExam: e.target.value })}
                  placeholder="e.g. End-Semester Finals, GATE 2027"
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Exam Date
                </label>
                <input
                  type="date"
                  value={profileForm.targetDate}
                  onChange={(e) => setProfileForm({ ...profileForm, targetDate: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    resetToDemo();
                    setShowProfileModal(false);
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Reset Defaults
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-glow hover:bg-blue-700 transition flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save Persona
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
