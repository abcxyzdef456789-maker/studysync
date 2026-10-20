// frontend/src/pages/ResourcesPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Library,
  Video,
  FileText,
  BookOpen,
  HelpCircle,
  ExternalLink,
  Star,
  Search,
  Filter,
  CheckCircle2,
  Compass,
  Plus,
  X,
  Sparkles,
  Layers,
  Check
} from 'lucide-react';
import { fetchFromApi } from '../api';
import { useCurriculum } from '../context/CurriculumContext';

export default function ResourcesPage() {
  const { syllabusList, activeSyllabusId, switchSubject } = useCurriculum();
  const [resources, setResources] = useState([]);
  const [subjectName, setSubjectName] = useState('Active Curriculum');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [topicsList, setTopicsList] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newResource, setNewResource] = useState({
    title: '',
    type: 'Video',
    topic: '',
    link: '',
    author: '',
    description: ''
  });
  const [notification, setNotification] = useState('');

  useEffect(() => {
    loadResources();
  }, [activeSyllabusId]);

  const loadResources = async () => {
    try {
      const data = await fetchFromApi('/resources');
      if (data && data.resources) {
        setResources(data.resources);
        if (data.subject) setSubjectName(data.subject);
        
        // Extract unique topics
        const topics = Array.from(new Set(data.resources.map((r) => r.topic))).filter(Boolean);
        setTopicsList(topics);
      }
    } catch (err) {
      console.warn('Could not load resources:', err);
    }
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    if (!newResource.title || !newResource.topic) return;

    try {
      const res = await fetchFromApi('/resources/add', {
        method: 'POST',
        body: JSON.stringify(newResource)
      });
      if (res && res.resource) {
        setResources([res.resource, ...resources]);
        setNotification(`Resource added: "${newResource.title}"`);
        setTimeout(() => setNotification(''), 4000);
        setShowAddModal(false);
        setNewResource({
          title: '',
          type: 'Video',
          topic: '',
          link: '',
          author: '',
          description: ''
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredResources = resources.filter((item) => {
    const matchesType =
      selectedType === 'All' ||
      item.type?.toLowerCase().includes(selectedType.toLowerCase());
    const matchesTopic =
      selectedTopic === 'All' ||
      item.topic?.toLowerCase() === selectedTopic.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesTopic && matchesSearch;
  });

  const getTypeIcon = (type = '') => {
    const t = type.toLowerCase();
    if (t.includes('video')) return <Video className="w-4 h-4 text-red-500" />;
    if (t.includes('pdf') || t.includes('sheet') || t.includes('cheat'))
      return <BookOpen className="w-4 h-4 text-emerald-500" />;
    if (t.includes('practice') || t.includes('question'))
      return <HelpCircle className="w-4 h-4 text-amber-500" />;
    return <FileText className="w-4 h-4 text-blue-500" />;
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
            <Library className="w-3.5 h-3.5" />
            Curated Academic Library
          </div>
          <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
            Study Resources & Materials
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Hand-picked video playlists, formula cheat sheets, lecture notes, and exam drill sheets for{' '}
            <span className="font-bold text-blue-600">{subjectName}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Subject Switcher */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
            <select
              value={activeSyllabusId}
              onChange={(e) => switchSubject(e.target.value)}
              className="text-xs font-bold text-slate-800 bg-transparent border-none focus:outline-none cursor-pointer pr-2 max-w-[180px] truncate"
            >
              {syllabusList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subjectName}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-glow hover:bg-blue-700 transition shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Learning Resource
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center justify-between shadow-sm animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification('')} className="text-emerald-600 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Topic Filters */}
      <div className="glass-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={`Search ${subjectName} videos, notes, cheat sheets...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>

          {/* Type Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {['All', 'Video', 'Notes', 'PDF Cheat Sheet', 'Practice Questions'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${
                  selectedType === type
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Pills Filter */}
        {topicsList.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100 pb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
              Filter By Topic:
            </span>
            <button
              onClick={() => setSelectedTopic('All')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg shrink-0 transition ${
                selectedTopic === 'All'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Topics ({resources.length})
            </button>
            {topicsList.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTopic(t)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg shrink-0 transition ${
                  selectedTopic === t
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="glass-card rounded-2xl p-6 border border-slate-200/90 hover:border-blue-400 hover:shadow-lg transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold">
                  {getTypeIcon(res.type)}
                  {res.type}
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {res.rating || 4.9}
                </span>
              </div>

              <h3 className="font-heading font-bold text-base text-slate-900 leading-snug mb-1.5">
                {res.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-3 mb-4">
                {res.description}
              </p>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-[11px] text-slate-600 mb-4">
                <div className="flex justify-between">
                  <span className="text-slate-400">Curriculum Topic:</span>
                  <span className="font-bold text-slate-800 truncate max-w-[160px]">{res.topic}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Author / Source:</span>
                  <span className="font-semibold text-slate-700">{res.author || 'StudySync AI'}</span>
                </div>
                {res.duration && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Runtime:</span>
                    <span className="font-semibold text-slate-700">{res.duration}</span>
                  </div>
                )}
                {res.pages && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pages:</span>
                    <span className="font-semibold text-slate-700">{res.pages}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                {res.difficulty || 'Intermediate'}
              </span>
              <a
                href={res.link || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Access Material <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-16 glass-card rounded-2xl">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 text-sm">No materials matching your filters</h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search query or reset the type and topic filters.
          </p>
        </div>
      )}

      {/* Add Resource Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-slate-900">
                    Add Learning Material
                  </h3>
                  <p className="text-xs text-slate-500">
                    Bookmark notes, video playlists, or sheets for {subjectName}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddResource} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Resource Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Complete Process Scheduling Problem Drill"
                  value={newResource.title}
                  onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Resource Type
                  </label>
                  <select
                    value={newResource.type}
                    onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="Video">Video</option>
                    <option value="Notes">Notes (PDF)</option>
                    <option value="PDF Cheat Sheet">PDF Cheat Sheet</option>
                    <option value="Practice Questions">Practice Questions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Topic
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Deadlocks"
                    value={newResource.topic}
                    onChange={(e) => setNewResource({ ...newResource, topic: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Resource URL / Link
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://youtube.com/... or https://..."
                  value={newResource.link}
                  onChange={(e) => setNewResource({ ...newResource, link: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Author / Channel
                </label>
                <input
                  type="text"
                  placeholder="e.g. Gate Smashers, NPTEL, Dr. Sharma"
                  value={newResource.author}
                  onChange={(e) => setNewResource({ ...newResource, author: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Description / Study Tips
                </label>
                <textarea
                  rows={2}
                  placeholder="What key formulas or concepts does this resource cover?"
                  value={newResource.description}
                  onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-glow hover:bg-blue-700 transition"
                >
                  Save Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
