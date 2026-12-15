// frontend/src/pages/SyllabusUploadPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileUp,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Layers,
  BookOpen,
  ArrowRight,
  Database,
  Compass,
  FileText,
  Upload,
  X,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Check,
  Plus,
  Trash2,
  Search,
  Filter,
  GraduationCap
} from 'lucide-react';
import { useCurriculum, UNIVERSAL_SYLLABI_PRESETS } from '../context/CurriculumContext';

export default function SyllabusUploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const {
    syllabusList,
    activeSyllabusId,
    activeSyllabus,
    switchSubject,
    extractSyllabus,
    deleteSubject,
    addCustomSubject,
    loadingCurriculum
  } = useCurriculum();

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('presets'); // 'presets' | 'upload' | 'paste' | 'builder' | 'manage'
  const [subjectCategory, setSubjectCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState('');

  // Upload & Paste state
  const [subjectName, setSubjectName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [expandedModules, setExpandedModules] = useState({ 0: true, 1: true });

  // Custom Unit Builder state
  const [customSubjectName, setCustomSubjectName] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [customTotalMarks, setCustomTotalMarks] = useState('100 Marks');
  const [customModules, setCustomModules] = useState([
    { name: 'Unit 1: Core Fundamentals & Theory', weightage: 25, status: 'mastered', subtopics: 'Definitions, Architecture, Baseline Principles' },
    { name: 'Unit 2: Analytical Models & Methods', weightage: 25, status: 'in-progress', subtopics: 'Core Algorithms, Problem Solving, Numerical Proofs' },
    { name: 'Unit 3: Advanced Optimization & Design', weightage: 25, status: 'weak', subtopics: 'Complex Analysis, Trade-offs, Edge Cases' },
    { name: 'Unit 4: Exam Practice & Previous Year Problems', weightage: 25, status: 'weak', subtopics: 'Past Year Trends, High-Frequency Problems' }
  ]);

  useEffect(() => {
    if (activeSyllabus?.subjectName) {
      setSubjectName(activeSyllabus.subjectName);
    }
  }, [activeSyllabus]);

  const handleSelectPreset = async (preset) => {
    setLoading(true);
    try {
      await switchSubject(preset.id);
      setNotification(`Active subject set to: "${preset.subjectName}"`);
      setTimeout(() => setNotification(''), 4000);
    } catch (error) {
      setNotification(error.message || 'Could not switch the active syllabus.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_\-]/g, ' ');
      setSubjectName(cleanName.replace(/syllabus|curriculum/gi, '').trim() || cleanName);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_\-]/g, ' ');
      setSubjectName(cleanName.replace(/syllabus|curriculum/gi, '').trim() || cleanName);
    }
  };

  const handleParseSyllabus = async (e) => {
    if (e) e.preventDefault();
    if (!selectedFile && !rawText.trim()) {
      setNotification('Please choose a file or paste syllabus text.');
      setTimeout(() => setNotification(''), 4000);
      return;
    }

    setLoading(true);
    setNotification('');

    const formData = new FormData();
    formData.append('subjectName', subjectName.trim() || 'Custom Syllabus');
    if (selectedFile) formData.append('file', selectedFile);
    if (rawText.trim()) formData.append('rawText', rawText.trim());

    try {
      const result = await extractSyllabus(formData);
      if (result) {
        setNotification(`Extracted ${result.topics?.length || 0} modules for "${result.subjectName}". Roadmap & quiz generator updated.`);
        setTimeout(() => setNotification(''), 5000);
      }
    } catch (err) {
      setNotification(err.message || 'Could not save the extracted syllabus.');
      setTimeout(() => setNotification(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  const handleAddModule = () => {
    setCustomModules(prev => [
      ...prev,
      {
        name: `Unit ${prev.length + 1}: Key Topics`,
        weightage: 20,
        status: 'weak',
        subtopics: 'Foundations, Proofs, Practice Questions'
      }
    ]);
  };

  const handleRemoveModule = (idx) => {
    if (customModules.length <= 1) return;
    setCustomModules(prev => prev.filter((_, i) => i !== idx));
  };

  const handleModuleChange = (idx, field, value) => {
    setCustomModules(prev =>
      prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
  };

  const handleAutoBalanceWeights = () => {
    const count = customModules.length;
    if (count === 0) return;
    const base = Math.floor(100 / count);
    const remainder = 100 - base * count;
    setCustomModules(prev =>
      prev.map((m, i) => ({
        ...m,
        weightage: i === 0 ? base + remainder : base
      }))
    );
  };

  const handleSaveCustom = async (e) => {
    e.preventDefault();
    if (!customSubjectName.trim()) {
      setNotification('Please enter a subject name.');
      return;
    }
    setLoading(true);
    try {
      await addCustomSubject({
        subjectName: customSubjectName.trim(),
        code: customCode.trim() || `SUB-${Math.floor(100 + Math.random() * 900)}`,
        totalWeightage: customTotalMarks,
        topics: customModules
      });
      setNotification(`Saved "${customSubjectName}" as your active syllabus.`);
      setTimeout(() => setNotification(''), 4000);
    } catch (error) {
      setNotification(error.message || 'Could not save the custom syllabus.');
    } finally {
      setLoading(false);
    }
  };

  // Filtered preset list
  const filteredPresets = UNIVERSAL_SYLLABI_PRESETS.filter(p => {
    const matchesCategory = subjectCategory === 'all' || p.category?.toLowerCase().includes(subjectCategory.toLowerCase());
    const matchesSearch = !searchQuery.trim() || p.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) || p.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-1.5 border border-blue-200">
            <BookOpen className="w-3.5 h-3.5" />
            Universal Syllabus & Curriculum Hub
          </div>
          <h1 className="text-2xl md:text-3xl font-heading font-black text-slate-900 tracking-tight">
            Configure Your Curriculum
          </h1>
          <p className="text-slate-600 text-xs md:text-sm mt-0.5">
            Choose a ready syllabus (Class 1-12, CBSE, ICSE, JEE, NEET, SSC, UPSC, GATE) or upload your own.
          </p>
        </div>

        {/* Active Route Pill */}
        <div className="px-4 py-2 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
          <Compass className="w-5 h-5 text-blue-600 shrink-0" />
          <div className="text-left">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Active Subject</span>
            <span className="text-xs font-bold text-slate-900 truncate max-w-[200px] block">
              {activeSyllabus?.subjectName || 'Select a Syllabus'}
            </span>
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto text-xs font-bold uppercase tracking-wider">
        {[
          { id: 'presets', label: '1-Click Presets', icon: Sparkles },
          { id: 'upload', label: 'Upload Document', icon: FileUp },
          { id: 'paste', label: 'Paste Syllabus', icon: FileText },
          { id: 'builder', label: 'Custom Builder', icon: Plus },
          { id: 'manage', label: `My Subjects (${syllabusList.length})`, icon: Layers }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
                activeTab === t.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: 1-CLICK UNIVERSAL PRESETS */}
      {activeTab === 'presets' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs font-semibold">
              <span className="text-slate-400 text-[11px] uppercase tracking-wider">Filter:</span>
              {[
                { id: 'all', label: 'All Exams' },
                { id: 'competitive', label: 'Competitive (JEE/NEET/SSC/UPSC/GATE)' },
                { id: 'school board', label: 'Boards (CBSE/ICSE/State)' },
                { id: 'primary', label: 'Class 1-5' },
                { id: 'middle', label: 'Class 6-8' },
                { id: 'university', label: 'University' }
              ].map(c => (
                <button
                  key={c.id}
                  onClick={() => setSubjectCategory(c.id)}
                  className={`px-3 py-1.5 rounded-lg transition text-xs whitespace-nowrap ${
                    subjectCategory === c.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search subject..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPresets.map(preset => {
              const isActive = activeSyllabusId === preset.id;
              return (
                <div
                  key={preset.id}
                  className={`p-5 rounded-2xl border transition flex flex-col justify-between ${
                    isActive
                      ? 'bg-blue-50/70 border-blue-400 shadow-sm ring-1 ring-blue-400'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {preset.category}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white flex items-center gap-1">
                          <Check className="w-3 h-3" /> Active GPS
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-slate-900 text-sm mb-1 line-clamp-2">
                      {preset.subjectName}
                    </h3>
                    <p className="text-[11px] text-slate-500 mb-3">
                      Code: {preset.code} • {preset.totalWeightage} • {preset.topics?.length} Modules
                    </p>

                    <div className="space-y-1 text-xs">
                      {preset.topics?.slice(0, 3).map((t, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-slate-600 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span className="truncate">{t.name}</span>
                        </div>
                      ))}
                      {(preset.topics?.length || 0) > 3 && (
                        <span className="text-[10px] text-slate-400 font-medium pl-3">
                          + {preset.topics.length - 3} more modules
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-medium">{preset.semester}</span>
                    <button
                      onClick={() => handleSelectPreset(preset)}
                      disabled={isActive || loading}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                        isActive
                          ? 'bg-slate-200 text-slate-500 cursor-default'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                      }`}
                    >
                      {isActive ? 'Current' : 'Select Syllabus'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: UPLOAD DOCUMENT */}
      {activeTab === 'upload' && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200 space-y-5">
          <div>
            <h2 className="text-base font-heading font-bold text-slate-900">Upload Syllabus Document</h2>
            <p className="text-xs text-slate-500">Supports PDF, DOCX, or TXT. AI extracts units, exam weightages, and quiz topics.</p>
          </div>

          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`p-8 border-2 border-dashed rounded-2xl text-center cursor-pointer transition ${
              dragOver ? 'border-blue-500 bg-blue-50/50' : 'border-slate-300 hover:border-blue-400 bg-slate-50/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3">
              <Upload className="w-6 h-6" />
            </div>
            {selectedFile ? (
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-900">{selectedFile.name}</p>
                <p className="text-[11px] text-slate-500">{(selectedFile.size / 1024).toFixed(1)} KB • Click to replace</p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-700">Click to browse or drag & drop syllabus file</p>
                <p className="text-[11px] text-slate-400">PDF, DOCX, or plain text</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Subject Name:
            </label>
            <input
              type="text"
              value={subjectName}
              onChange={e => setSubjectName(e.target.value)}
              placeholder="e.g. CBSE Class 10 Science, IIT-JEE Physics, SSC CGL Reasoning"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleParseSyllabus}
            disabled={loading || !selectedFile}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs cursor-pointer flex items-center justify-center gap-2 disabled:bg-slate-300"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Extract & Activate Syllabus
          </button>
        </div>
      )}

      {/* TAB 3: PASTE TEXT */}
      {activeTab === 'paste' && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200 space-y-4">
          <div>
            <h2 className="text-base font-heading font-bold text-slate-900">Paste Syllabus Outline</h2>
            <p className="text-xs text-slate-500">Paste chapters, units, or topic outlines directly from any school or exam notice.</p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Subject Name:
            </label>
            <input
              type="text"
              value={subjectName}
              onChange={e => setSubjectName(e.target.value)}
              placeholder="e.g. NEET Biology, Class 12 Chemistry, UPSC GS Paper 1"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Syllabus Text:
            </label>
            <textarea
              rows={8}
              value={rawText}
              onChange={e => setRawText(e.target.value)}
              placeholder={`Unit 1: Foundations\nTopic A, Topic B, Topic C\n\nUnit 2: Advanced Applications\nTopic D, Topic E...`}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleParseSyllabus}
            disabled={loading || !rawText.trim()}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs cursor-pointer flex items-center justify-center gap-2 disabled:bg-slate-300"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Parse & Set Active GPS
          </button>
        </div>
      )}

      {/* TAB 4: CUSTOM BUILDER */}
      {activeTab === 'builder' && (
        <form onSubmit={handleSaveCustom} className="glass-card rounded-2xl p-6 border border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-heading font-bold text-slate-900">Custom Curriculum Builder</h2>
              <p className="text-xs text-slate-500">Configure units, subtopics, and exam marks weights manually.</p>
            </div>
            <button
              type="button"
              onClick={handleAutoBalanceWeights}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 self-start sm:self-auto cursor-pointer"
            >
              Auto-Balance Weightages
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Subject Title:
              </label>
              <input
                type="text"
                required
                value={customSubjectName}
                onChange={e => setCustomSubjectName(e.target.value)}
                placeholder="e.g. Class 11 Physics, GATE Discrete Mathematics"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Total Exam Marks:
              </label>
              <input
                type="text"
                value={customTotalMarks}
                onChange={e => setCustomTotalMarks(e.target.value)}
                placeholder="100 Marks"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
              Curriculum Units & Modules:
            </label>
            {customModules.map((mod, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={mod.name}
                    onChange={e => handleModuleChange(idx, 'name', e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder={`Unit ${idx + 1} Name`}
                  />
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={mod.weightage}
                        onChange={e => handleModuleChange(idx, 'weightage', e.target.value)}
                        className="w-14 px-2 py-1.5 text-xs text-center rounded-lg border border-slate-200"
                      />
                      <span className="text-xs text-slate-500 font-bold">%</span>
                    </div>
                    {customModules.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveModule(idx)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  value={mod.subtopics}
                  onChange={e => handleModuleChange(idx, 'subtopics', e.target.value)}
                  placeholder="Subtopics (comma-separated, e.g. Topic 1, Topic 2, Formula Proofs)"
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            ))}

            <button
              type="button"
              onClick={handleAddModule}
              className="px-3 py-2 rounded-xl border border-dashed border-slate-300 hover:border-blue-400 text-blue-600 font-bold text-xs flex items-center justify-center gap-1 w-full cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Another Unit
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs cursor-pointer"
          >
            Save Custom Curriculum
          </button>
        </form>
      )}

      {/* TAB 5: MANAGE SUBJECTS */}
      {activeTab === 'manage' && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200 space-y-4">
          <div>
            <h2 className="text-base font-heading font-bold text-slate-900">Your Enrolled Subjects</h2>
            <p className="text-xs text-slate-500">Switch between your active study curricula or remove old outlines.</p>
          </div>

          <div className="divide-y divide-slate-100">
            {syllabusList.map(s => {
              const isActive = s.id === activeSyllabusId;
              return (
                <div key={s.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-xs md:text-sm truncate">{s.subjectName}</h3>
                      {isActive && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {s.code || 'Curriculum'} • {s.topics?.length || 0} Modules • {s.totalWeightage || '100 Marks'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isActive && (
                      <button
                        onClick={() => switchSubject(s.id)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-xs cursor-pointer"
                      >
                        Activate
                      </button>
                    )}
                    {syllabusList.length > 1 && (
                      <button
                        onClick={() => deleteSubject(s.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg cursor-pointer"
                        title="Delete syllabus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
