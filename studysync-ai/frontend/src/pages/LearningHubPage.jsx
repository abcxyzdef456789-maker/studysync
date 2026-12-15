import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  Library,
  LoaderCircle,
  LockKeyhole,
  MessageCircle,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Flame,
  Trophy,
  Video
} from 'lucide-react';
import { requestFromApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';

const EMPTY_PROGRESS = {
  enrolledCourseIds: [],
  completedLessonIds: [],
  studyDays: []
};

function readLearningStore() {
  try {
    const stored = localStorage.getItem('studysync_learning_progress');
    const value = stored ? JSON.parse(stored) : {};
    if (!value || Array.isArray(value) || typeof value !== 'object') {
      throw new Error('Stored learning progress has an invalid shape.');
    }
    return value;
  } catch (error) {
    console.error('Could not read saved learning progress:', error);
    return {};
  }
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayOrdinal(dateKey) {
  return Date.parse(`${dateKey}T00:00:00Z`) / 86400000;
}

function getCurrentStreak(studyDays, todayKey) {
  const days = new Set(studyDays.map(dayOrdinal));
  let cursor = dayOrdinal(todayKey);
  if (!days.has(cursor)) cursor -= 1;
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor -= 1;
  }
  return streak;
}

function getYouTubeVideoId(value) {
  try {
    const url = new URL(value.trim());
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';
    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0] || '';
    } else if (['youtube.com', 'm.youtube.com', 'music.youtube.com'].includes(host)) {
      videoId = url.searchParams.get('v') || '';
      if (!videoId) {
        const pathMatch = url.pathname.match(/^\/(?:embed|shorts)\/([A-Za-z0-9_-]{11})/);
        videoId = pathMatch?.[1] || '';
      }
    }
    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : '';
  } catch {
    return '';
  }
}

function makeSearchUrl(provider, query) {
  const base = provider === 'youtube'
    ? 'https://www.youtube.com/results'
    : 'https://www.google.com/search';
  const key = provider === 'youtube' ? 'search_query' : 'q';
  return `${base}?${key}=${encodeURIComponent(query)}`;
}

export default function LearningHubPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { activeSyllabus, activeSyllabusId } = useCurriculum();
  const [learningStore, setLearningStore] = useState(readLearningStore);
  const learningStoreRef = useRef(learningStore);
  const [todayKey] = useState(localDateKey);
  const [activeTab, setActiveTab] = useState('catalog');
  const [selectedSubject, setSelectedSubject] = useState('All subjects');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseName, setSelectedCourseName] = useState('');
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoId, setVideoId] = useState('');
  const [progressError, setProgressError] = useState('');
  const [storageError, setStorageError] = useState('');
  const [tutorQuestion, setTutorQuestion] = useState('');
  const [tutorMessages, setTutorMessages] = useState([]);
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState('');
  const [studyGuide, setStudyGuide] = useState(null);
  const [studyGuideLoading, setStudyGuideLoading] = useState(false);
  const [studyGuideError, setStudyGuideError] = useState('');
  const [leaderboard, setLeaderboard] = useState(null);
  const [leaderboardName, setLeaderboardName] = useState('Learner');
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState('');

  const progressKey = `${user?.id || user?.email || 'student'}:${activeSyllabusId || 'active'}`;
  const progress = learningStore[progressKey] || EMPTY_PROGRESS;
  const topics = activeSyllabus?.topics || [];
  const courses = topics
    .filter((topic) => topic?.name)
    .map((topic) => ({
      ...topic,
      subjectName: topic.subject
        || activeSyllabus?.subjects?.find((subject) => subject.id === topic.subjectId)?.name
        || activeSyllabus?.subjectName
        || 'General'
    }));
  const subjects = ['All subjects', ...new Set(courses.map((course) => course.subjectName))];
  const filteredCourses = courses.filter((course) => {
    const matchesSubject = selectedSubject === 'All subjects' || course.subjectName === selectedSubject;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = !query
      || course.name.toLowerCase().includes(query)
      || course.subtopics?.some((lesson) => lesson.toLowerCase().includes(query));
    return matchesSubject && matchesSearch;
  });
  const enrolledCourses = courses.filter((course) => progress.enrolledCourseIds.includes(course.name));
  const selectedCourse = courses.find((course) => course.name === selectedCourseName) || courses[0];
  const dailyCourse = courses.length ? courses[dayOrdinal(todayKey) % courses.length] : null;
  const lessons = selectedCourse?.subtopics?.length ? selectedCourse.subtopics : ['Core concepts'];
  const selectedLesson = lessons[selectedLessonIndex] || lessons[0];
  const completedCount = progress.completedLessonIds.length;
  const currentStreak = getCurrentStreak(progress.studyDays, todayKey);
  const weeklyLessonCount = progress.studyDays.filter((day) => {
    const ageDays = dayOrdinal(todayKey) - dayOrdinal(day);
    return ageDays >= 0 && ageDays < 7;
  }).length;

  const lessonId = selectedCourse ? `${selectedCourse.name}:${selectedLessonIndex}` : '';
  const isLessonComplete = progress.completedLessonIds.includes(lessonId);

  const tabs = [
    { id: 'catalog', label: 'Course catalog', icon: Library },
    { id: 'my-learning', label: 'My learning', icon: Play },
    { id: 'tutor', label: 'Ask a doubt', icon: MessageCircle },
    { id: 'community', label: 'Streak & leaderboard', icon: Trophy }
  ];

  const googleSearchUrl = selectedCourse
    ? makeSearchUrl(
      'google',
      `${selectedLesson} ${selectedCourse.name} ${activeSyllabus?.subjectName || ''} explanation notes`
    )
    : '';
  const youtubeSearchUrl = selectedCourse
    ? makeSearchUrl(
      'youtube',
      `${selectedLesson} ${selectedCourse.name} ${activeSyllabus?.subjectName || ''} lesson`
    )
    : '';

  const commitLearningStore = useCallback((update) => {
    const nextStore = update(learningStoreRef.current);
    learningStoreRef.current = nextStore;
    setLearningStore(nextStore);
    try {
      localStorage.setItem('studysync_learning_progress', JSON.stringify(nextStore));
      setStorageError('');
    } catch (error) {
      console.error('Could not save learning progress:', error);
      setStorageError('Progress could not be saved in this browser. Check your storage settings.');
    }
  }, []);

  useEffect(() => {
    let active = true;
    requestFromApi('/learning/progress')
      .then((remoteProgress) => {
        if (!active) return;
        commitLearningStore((previous) => {
          const current = previous[progressKey] || EMPTY_PROGRESS;
          return {
            ...previous,
            [progressKey]: {
              ...current,
              enrolledCourseIds: [...new Set([
                ...current.enrolledCourseIds,
                ...(remoteProgress.enrolledCourseIds || [])
              ])],
              completedLessonIds: [...new Set([
                ...current.completedLessonIds,
                ...(remoteProgress.completedLessonIds || [])
              ])],
              studyDays: [...new Set([
                ...current.studyDays,
                ...(remoteProgress.studyDays || [])
              ])]
            }
          };
        });
      })
      .catch((error) => {
        if (active) setProgressError(`Account progress could not sync: ${error.message}`);
      });
    return () => {
      active = false;
    };
  }, [commitLearningStore, progressKey]);

  useEffect(() => {
    if (activeTab !== 'community') return undefined;
    let active = true;
    requestFromApi('/learning/leaderboard')
      .then((result) => {
        if (!active) return;
        setLeaderboard(result);
        setLeaderboardName(result.displayName || 'Learner');
        setLeaderboardError('');
      })
      .catch((error) => {
        if (active) setLeaderboardError(error.message);
      })
      .finally(() => {
        if (active) setLeaderboardLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeTab]);

  const updateProgress = (update) => {
    commitLearningStore((previous) => {
      const current = previous[progressKey] || EMPTY_PROGRESS;
      return { ...previous, [progressKey]: update(current) };
    });
  };

  const enrollInCourse = (course) => {
    setSelectedCourseName(course.name);
    setSelectedLessonIndex(0);
    setVideoUrl('');
    setVideoId('');
    setStudyGuide(null);
    setStudyGuideError('');
    const alreadyEnrolled = progress.enrolledCourseIds.includes(course.name);
    updateProgress((current) => ({
      ...current,
      enrolledCourseIds: [...new Set([...current.enrolledCourseIds, course.name])]
    }));
    setActiveTab('my-learning');
    if (alreadyEnrolled) return;
    requestFromApi('/learning/enroll', {
      method: 'POST',
      body: JSON.stringify({ course: course.name })
    })
      .then((remoteProgress) => {
        updateProgress((current) => ({
          ...current,
          enrolledCourseIds: [...new Set([
            ...current.enrolledCourseIds,
            ...(remoteProgress.enrolledCourseIds || [])
          ])]
        }));
        setProgressError('');
      })
      .catch((error) => {
        setProgressError(`Course enrollment is saved on this device, but account sync failed: ${error.message}`);
      });
  };

  const completeLesson = async () => {
    if (!selectedCourse || isLessonComplete) return;
    const today = localDateKey();
    updateProgress((current) => ({
      ...current,
      completedLessonIds: [...new Set([...current.completedLessonIds, lessonId])],
      studyDays: [...new Set([...current.studyDays, today])]
    }));
    setProgressError('');
    try {
      const remoteProgress = await requestFromApi('/learning/complete', {
        method: 'POST',
        body: JSON.stringify({ course: selectedCourse.name, lessonIndex: selectedLessonIndex })
      });
      updateProgress((current) => ({
        ...current,
        completedLessonIds: [...new Set([
          ...current.completedLessonIds,
          ...(remoteProgress.completedLessonIds || [])
        ])],
        studyDays: [...new Set([...current.studyDays, ...(remoteProgress.studyDays || [])])]
      }));
    } catch (error) {
      setProgressError(`This lesson is saved on this device, but account sync failed: ${error.message}`);
    }
  };

  const startPractice = (course) => {
    navigate(`/assessment?topic=${encodeURIComponent(course.name)}`);
  };

  const openLesson = (index) => {
    setSelectedLessonIndex(index);
    setVideoUrl('');
    setVideoId('');
    setStudyGuide(null);
    setStudyGuideError('');
  };

  const loadYouTubeVideo = (event) => {
    event.preventDefault();
    const parsedId = getYouTubeVideoId(videoUrl);
    if (!parsedId) {
      setProgressError('Enter a valid YouTube video URL to load the embedded player.');
      setVideoId('');
      return;
    }
    setProgressError('');
    setVideoId(parsedId);
  };

  const askTutor = async (event) => {
    event.preventDefault();
    const question = tutorQuestion.trim();
    if (!question || tutorLoading) return;
    setTutorMessages((messages) => [...messages, { role: 'student', text: question }]);
    setTutorQuestion('');
    setTutorError('');
    setTutorLoading(true);
    try {
      const response = await requestFromApi('/tutor/ask', {
        method: 'POST',
        body: JSON.stringify({
          question,
          topic: selectedCourse?.name || '',
          subject: selectedCourse?.subjectName || activeSyllabus?.subjectName || ''
        })
      });
      if (!response?.answer) throw new Error('The tutor returned an empty answer.');
      setTutorMessages((messages) => [...messages, { role: 'tutor', text: response.answer }]);
    } catch (error) {
      setTutorError(error.message);
    } finally {
      setTutorLoading(false);
    }
  };

  const generateStudyGuide = async () => {
    if (!selectedCourse || !selectedLesson || studyGuideLoading) return;
    setStudyGuideError('');
    setStudyGuide(null);
    setStudyGuideLoading(true);
    try {
      const response = await requestFromApi('/tutor/lesson', {
        method: 'POST',
        body: JSON.stringify({
          course: selectedCourse.name,
          lesson: selectedLesson
        })
      });
      if (!response?.studyGuide) throw new Error('The tutor returned an incomplete study guide.');
      setStudyGuide(response.studyGuide);
    } catch (error) {
      setStudyGuideError(error.message);
    } finally {
      setStudyGuideLoading(false);
    }
  };

  const updateLeaderboardConsent = async (enabled) => {
    setLeaderboardLoading(true);
    setLeaderboardError('');
    try {
      const response = await requestFromApi('/learning/leaderboard/consent', {
        method: 'PUT',
        body: JSON.stringify({ enabled, displayName: leaderboardName })
      });
      setLeaderboard(response);
    } catch (error) {
      setLeaderboardError(error.message);
    } finally {
      setLeaderboardLoading(false);
    }
  };

  const refreshLeaderboard = async () => {
    setLeaderboardLoading(true);
    setLeaderboardError('');
    try {
      const response = await requestFromApi('/learning/leaderboard');
      setLeaderboard(response);
      setLeaderboardName(response.displayName || 'Learner');
    } catch (error) {
      setLeaderboardError(error.message);
    } finally {
      setLeaderboardLoading(false);
    }
  };

  const renderCourseCard = (course) => {
    const courseLessons = course.subtopics?.length || 1;
    const done = progress.completedLessonIds.filter((id) => id.startsWith(`${course.name}:`)).length;
    const enrolled = progress.enrolledCourseIds.includes(course.name);
    return (
      <article key={course.name} className="glass-card flex flex-col rounded-2xl p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
            <BookOpen className="h-5 w-5" />
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            {course.subjectName}
          </span>
        </div>
        <h3 className="font-heading text-lg font-bold text-slate-900">{course.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
          {course.subtopics?.slice(0, 2).join(' · ') || `Start learning the core ideas in ${course.name}.`}
        </p>
        <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1"><Play className="h-3.5 w-3.5" />{courseLessons} lessons</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" />{done}/{courseLessons} complete</span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-violet-600 transition-all" style={{ width: `${Math.min(100, (done / courseLessons) * 100)}%` }} />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => enrollInCourse(course)}
            className="rounded-xl bg-violet-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-violet-700"
          >
            {enrolled ? 'Continue course' : 'Enroll for free'}
          </button>
          <button
            type="button"
            onClick={() => startPractice(course)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-violet-300 hover:text-violet-700"
          >
            Practice test
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-7 pb-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 p-6 text-white shadow-lg md:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              <GraduationCap className="h-4 w-4" /> StudySync Learning Hub
            </span>
            <h1 className="mt-4 font-heading text-3xl font-black tracking-tight md:text-4xl">Learn your way, one lesson at a time.</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
              Browse your curriculum, learn with creator-hosted videos, practice with topic tests, and ask the AI tutor when you get stuck.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 md:min-w-48">
            <p className="text-xs font-semibold text-indigo-100">Active curriculum</p>
            <p className="mt-1 font-heading text-base font-bold">{activeSyllabus?.subjectName || 'Loading curriculum'}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Flame className="h-5 w-5" /></span>
          <div><p className="text-xs font-semibold text-slate-500">Current study streak</p><p className="font-heading text-xl font-black text-slate-900">{currentStreak} {currentStreak === 1 ? 'day' : 'days'}</p></div>
        </div>
        <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-5 w-5" /></span>
          <div><p className="text-xs font-semibold text-slate-500">Lessons completed</p><p className="font-heading text-xl font-black text-slate-900">{completedCount}</p></div>
        </div>
        <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Clock3 className="h-5 w-5" /></span>
          <div><p className="text-xs font-semibold text-slate-500">Active courses</p><p className="font-heading text-xl font-black text-slate-900">{enrolledCourses.length}<span className="ml-1 text-xs font-medium text-slate-500">· {weeklyLessonCount} active days this week</span></p></div>
        </div>
      </section>

      {(progressError || storageError) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
          {progressError || storageError}
        </div>
      )}

      <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2" aria-label="Learning hub sections">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            aria-current={activeTab === id ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              activeTab === id ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icon className="h-4 w-4" />{label}
          </button>
        ))}
      </nav>

      {activeTab === 'catalog' && (
        <section className="space-y-5">
          {dailyCourse && (
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800"><Sparkles className="h-3.5 w-3.5" />Daily practice</span>
                <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">A 5-question sprint for {dailyCourse.name}</h3>
                <p className="mt-1 text-xs text-slate-600">Practice with the existing topic assessment and get your results saved to StudySync.</p>
              </div>
              <button type="button" onClick={() => startPractice(dailyCourse)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-xs font-bold text-amber-950 transition hover:bg-amber-400"><Play className="h-4 w-4" />Start today&apos;s sprint</button>
            </div>
          )}
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h2 className="font-heading text-2xl font-black text-slate-900">Explore courses</h2>
              <p className="mt-1 text-sm text-slate-500">Courses are built from the topics in your active syllabus.</p>
            </div>
            <label className="relative block w-full md:max-w-sm">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search courses or lessons"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </label>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {subjects.map((subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => setSelectedSubject(subject)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  selectedSubject === subject ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
          {filteredCourses.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filteredCourses.map(renderCourseCard)}</div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Library className="mx-auto h-9 w-9 text-slate-300" />
              <h3 className="mt-3 font-bold text-slate-800">No courses found</h3>
              <p className="mt-1 text-sm text-slate-500">
                {courses.length ? 'Try another search or subject.' : 'Add or select a syllabus to build your course catalog.'}
              </p>
            </div>
          )}
        </section>
      )}

      {activeTab === 'my-learning' && (
        <section className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-black text-slate-900">My learning</h2>
              <p className="mt-1 text-sm text-slate-500">Choose a lesson, watch a creator-hosted video, then mark your progress.</p>
            </div>
            {enrolledCourses.length ? enrolledCourses.map((course) => (
              <button
                key={course.name}
                type="button"
                onClick={() => {
                  setSelectedCourseName(course.name);
                  setSelectedLessonIndex(0);
                  setVideoUrl('');
                  setVideoId('');
                  setStudyGuide(null);
                  setStudyGuideError('');
                }}
                className={`block w-full rounded-2xl border p-4 text-left transition ${
                  selectedCourse?.name === course.name ? 'border-violet-400 bg-violet-50' : 'border-slate-200 bg-white hover:border-violet-200'
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wide text-violet-700">{course.subjectName}</span>
                <span className="mt-1 block font-heading font-bold text-slate-900">{course.name}</span>
                <span className="mt-1 block text-xs text-slate-500">{course.subtopics?.length || 1} lessons</span>
              </button>
            )) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6">
                <p className="text-sm font-semibold text-slate-800">Your learning list is empty.</p>
                <button type="button" onClick={() => setActiveTab('catalog')} className="mt-3 text-sm font-bold text-violet-700 hover:underline">Browse the course catalog <ArrowUpRight className="inline h-4 w-4" /></button>
              </div>
            )}
          </div>

          {selectedCourse && enrolledCourses.some((course) => course.name === selectedCourse.name) ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-violet-700">{selectedCourse.subjectName}</span>
                    <h3 className="mt-1 font-heading text-xl font-black text-slate-900">{selectedCourse.name}</h3>
                  </div>
                  <button type="button" onClick={() => startPractice(selectedCourse)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-amber-950 hover:bg-amber-300">
                    <Award className="h-4 w-4" /> Take topic test
                  </button>
                </div>
                <div className="mt-5 space-y-2">
                  {lessons.map((lesson, index) => {
                    const id = `${selectedCourse.name}:${index}`;
                    const complete = progress.completedLessonIds.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => openLesson(index)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                          selectedLessonIndex === index ? 'border-violet-300 bg-violet-50' : 'border-slate-100 bg-slate-50 hover:bg-white'
                        }`}
                      >
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          complete ? 'bg-emerald-100 text-emerald-700' : 'bg-white text-slate-500'
                        }`}>{complete ? <Check className="h-4 w-4" /> : index + 1}</span>
                        <span className="flex-1 text-sm font-semibold text-slate-800">{lesson}</span>
                        {selectedLessonIndex === index && <Play className="h-4 w-4 text-violet-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"><Video className="h-5 w-5" /></span>
                  <div>
                    <h4 className="font-heading font-bold text-slate-900">{selectedLesson}</h4>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Find a video from a creator you trust, then paste its YouTube URL below to play it here.</p>
                  </div>
                </div>
                {videoId ? (
                  <div className="mt-4 overflow-hidden rounded-xl bg-black">
                    <iframe
                      className="aspect-video w-full"
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      title={`YouTube lesson: ${selectedLesson}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="mt-4 flex aspect-video items-center justify-center rounded-xl bg-slate-900 px-6 text-center text-sm text-slate-300">
                    <div><Play className="mx-auto h-8 w-8 text-slate-500" /><p className="mt-2">Your selected YouTube lesson will play here.</p></div>
                  </div>
                )}
                <form onSubmit={loadYouTubeVideo} className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input
                    value={videoUrl}
                    onChange={(event) => setVideoUrl(event.target.value)}
                    placeholder="Paste a YouTube video URL"
                    aria-label="YouTube video URL"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                  />
                  <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-700">Load video</button>
                </form>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={youtubeSearchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"><Video className="h-4 w-4" />Search YouTube<ExternalLink className="h-3 w-3" /></a>
                  <a href={googleSearchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"><Search className="h-4 w-4" />Search Google<ExternalLink className="h-3 w-3" /></a>
                </div>
                <p className="mt-3 text-[11px] leading-5 text-slate-400">Searches open on Google or YouTube. Videos stay hosted by their creators; StudySync does not copy or rehost them.</p>
                <div className="mt-4 rounded-xl border border-violet-100 bg-violet-50/70 p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h5 className="text-sm font-bold text-violet-950">Study this lesson</h5>
                      <p className="mt-1 text-xs leading-5 text-violet-800">Generate a syllabus-based explanation, worked example, and self-check questions.</p>
                    </div>
                    <button
                      type="button"
                      onClick={generateStudyGuide}
                      disabled={studyGuideLoading}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-violet-800 disabled:cursor-wait disabled:opacity-60"
                    >
                      {studyGuideLoading ? <><LoaderCircle className="h-4 w-4 animate-spin" />Building guide…</> : <><Sparkles className="h-4 w-4" />Generate study guide</>}
                    </button>
                  </div>
                  {studyGuideError && <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900" role="alert">{studyGuideError}</p>}
                  {studyGuide && (
                    <div className="mt-4 space-y-4 border-t border-violet-200 pt-4 text-sm leading-6 text-slate-700">
                      <p>{studyGuide.overview}</p>
                      <div>
                        <h6 className="font-bold text-slate-900">What you&apos;ll learn</h6>
                        <ul className="mt-1 list-disc space-y-1 pl-5">
                          {studyGuide.learningObjectives.map((objective) => <li key={objective}>{objective}</li>)}
                        </ul>
                      </div>
                      {studyGuide.sections.map((section) => (
                        <article key={section.title} className="rounded-lg border border-violet-100 bg-white p-3">
                          <h6 className="font-bold text-slate-900">{section.title}</h6>
                          <p className="mt-1 whitespace-pre-wrap">{section.explanation}</p>
                          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-violet-700">Worked example</p>
                          <p className="mt-1 whitespace-pre-wrap">{section.example}</p>
                        </article>
                      ))}
                      <div>
                        <h6 className="font-bold text-slate-900">Key takeaways</h6>
                        <ul className="mt-1 list-disc space-y-1 pl-5">
                          {studyGuide.keyTakeaways.map((takeaway) => <li key={takeaway}>{takeaway}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h6 className="font-bold text-slate-900">Check your understanding</h6>
                        {studyGuide.selfCheck.map((item) => (
                          <details key={item.question} className="rounded-lg border border-slate-200 bg-white p-3">
                            <summary className="cursor-pointer font-semibold text-slate-800">{item.question}</summary>
                            <p className="mt-2 whitespace-pre-wrap text-slate-600">{item.answer}</p>
                          </details>
                        ))}
                      </div>
                      <p className="text-[11px] leading-5 text-slate-500">AI-generated learning aid. Verify important facts against your official course material.</p>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={completeLesson}
                  disabled={isLessonComplete}
                  className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                    isLessonComplete ? 'cursor-default bg-emerald-50 text-emerald-700' : 'bg-violet-600 text-white hover:bg-violet-700'
                  }`}
                >
                  {isLessonComplete ? <><CheckCircle2 className="h-4 w-4" />Lesson completed</> : <><Check className="h-4 w-4" />Mark lesson complete</>}
                </button>
              </div>
            </div>
          ) : enrolledCourses.length ? (
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Select a course to continue.</div>
          ) : null}
        </section>
      )}

      {activeTab === 'tutor' && (
        <section className="mx-auto max-w-3xl space-y-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-violet-700"><Sparkles className="h-3.5 w-3.5" />AI study support</span>
            <h2 className="mt-3 font-heading text-2xl font-black text-slate-900">Ask a doubt</h2>
            <p className="mt-1 text-sm text-slate-500">Get a step-by-step explanation for your active curriculum. Verify important exam facts with official materials.</p>
          </div>
          <div className="min-h-72 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
            {!tutorMessages.length && (
              <div className="flex min-h-56 flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-700"><HelpCircle className="h-7 w-7" /></span>
                <h3 className="mt-3 font-heading font-bold text-slate-900">What are you stuck on?</h3>
                <p className="mt-1 max-w-md text-sm text-slate-500">Ask for a concept explanation, a worked example, or help understanding a step in your solution.</p>
              </div>
            )}
            {tutorMessages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === 'student' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === 'student' ? 'bg-violet-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-800'
                }`}>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-70">{message.role === 'student' ? 'You' : 'StudySync tutor'}</p>
                  {message.text}
                </div>
              </div>
            ))}
            {tutorLoading && <div className="flex items-center gap-2 text-sm text-slate-500"><LoaderCircle className="h-4 w-4 animate-spin" />The tutor is working through your question…</div>}
            {tutorError && <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="alert">{tutorError}</p>}
          </div>
          <form onSubmit={askTutor} className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <textarea
              value={tutorQuestion}
              onChange={(event) => setTutorQuestion(event.target.value)}
              maxLength={2000}
              rows={2}
              placeholder="Type your question…"
              aria-label="Question for the AI tutor"
              className="min-h-12 flex-1 resize-y rounded-xl border-0 px-2 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-100"
            />
            <button type="submit" disabled={!tutorQuestion.trim() || tutorLoading} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-violet-600 px-4 text-xs font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"><Send className="h-4 w-4" />Ask</button>
          </form>
          <p className="text-xs text-slate-400">Questions are sent to the configured AI provider to generate a response. Avoid sharing personal or sensitive information.</p>
        </section>
      )}

      {activeTab === 'community' && (
        <section className="grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div className="space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-black text-slate-900">Your study streak</h2>
              <p className="mt-1 text-sm text-slate-500">Completing a lesson adds today to your study streak.</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 p-6 text-white shadow-md">
              <Flame className="h-8 w-8" />
              <p className="mt-4 text-sm font-semibold text-orange-50">Consecutive active days</p>
              <p className="font-heading text-5xl font-black">{currentStreak}</p>
              <p className="mt-1 text-xs text-orange-50">Keep learning to build your streak.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                <div><p className="text-sm font-bold text-blue-950">Anonymous leaderboard</p><p className="mt-1 text-xs leading-5 text-blue-900">Joining is optional. Only your chosen display name and number of lessons completed in the last 7 days are shown.</p></div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><Trophy className="h-5 w-5" /></span>
                <h3 className="mt-3 font-heading text-xl font-black text-slate-900">Weekly lesson leaderboard</h3>
                <p className="mt-1 text-xs text-slate-500">Ranks learners by completed lessons in the past 7 days.</p>
              </div>
              <button type="button" onClick={refreshLeaderboard} disabled={leaderboardLoading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50">
                {leaderboardLoading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}Refresh
              </button>
            </div>

            {leaderboardError && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="alert">{leaderboardError}</p>}
            {!leaderboardLoading && leaderboard?.optedIn !== true && (
              <form
                className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                onSubmit={(event) => { event.preventDefault(); updateLeaderboardConsent(true); }}
              >
                <label className="block text-xs font-semibold text-slate-700" htmlFor="leaderboard-name">Choose a display name</label>
                <input id="leaderboard-name" value={leaderboardName} maxLength={24} onChange={(event) => setLeaderboardName(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-400" />
                <button type="submit" disabled={leaderboardLoading || !leaderboardName.trim()} className="w-full rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-700 disabled:opacity-50">Opt in to the anonymous board</button>
              </form>
            )}

            {leaderboard?.optedIn === true && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900">
                  <span className="inline-flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4" />Participating as {leaderboard.displayName}</span>
                  <button type="button" onClick={() => updateLeaderboardConsent(false)} disabled={leaderboardLoading} className="font-bold underline underline-offset-2">Opt out</button>
                </div>
                {leaderboard.entries?.length ? (
                  <ol className="space-y-2">
                    {leaderboard.entries.map((entry) => (
                      <li key={`${entry.rank}-${entry.displayName}`} className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${
                        entry.isCurrentUser ? 'border-violet-200 bg-violet-50' : 'border-slate-100 bg-white'
                      }`}>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black text-slate-600">{entry.rank}</span>
                        <span className="min-w-0 flex-1 truncate text-sm font-bold text-slate-800">{entry.displayName}{entry.isCurrentUser ? ' · You' : ''}</span>
                        <span className="shrink-0 text-xs font-semibold text-slate-500">{entry.completedLessons} {entry.completedLessons === 1 ? 'lesson' : 'lessons'}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center">
                    <LockKeyhole className="mx-auto h-6 w-6 text-slate-300" />
                    <p className="mt-2 text-sm font-semibold text-slate-700">The board is ready for learners</p>
                    <p className="mt-1 text-xs text-slate-500">Your completed lessons will appear here. Other students must opt in to show up.</p>
                  </div>
                )}
              </div>
            )}
            <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] leading-5 text-slate-400"><LockKeyhole className="h-3.5 w-3.5" />Your email and account name are never shown on the board.</p>
          </div>
        </section>
      )}
    </div>
  );
}
