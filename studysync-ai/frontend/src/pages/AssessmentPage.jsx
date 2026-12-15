// frontend/src/pages/AssessmentPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  BrainCircuit,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  AlertTriangle,
  Lightbulb,
  Check,
  Compass,
  BookOpen,
  ChevronDown
} from 'lucide-react';
import { requestFromApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';

export default function AssessmentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const { syllabusList, activeSyllabusId, activeSyllabus, switchSubject } = useCurriculum();

  const activeSyllabusTopics = activeSyllabus?.topics || [];
  const subjectOptions = activeSyllabus?.subjects?.length
    ? activeSyllabus.subjects.map(({ id, name }) => ({ id, name }))
    : [...new Map(activeSyllabusTopics.map((topic) => [
      topic.subjectId || 'all',
      { id: topic.subjectId || 'all', name: topic.subject || activeSyllabus?.subjectName || 'All chapters' }
    ])).values()];
  const initialSubjectId = searchParams.get('subject') || subjectOptions[0]?.id || '';
  const initialTopics = activeSyllabusTopics.filter((topic) => (
    !initialSubjectId || (topic.subjectId || 'all') === initialSubjectId
  ));
  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId);
  const [selectedTopic, setSelectedTopic] = useState(searchParams.get('topic') || initialTopics[0]?.name || '');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [scoreResult, setScoreResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quizError, setQuizError] = useState('');
  const [assessmentMode, setAssessmentMode] = useState('standard');
  const subjectTopics = activeSyllabusTopics.filter((topic) => (
    !selectedSubjectId || (topic.subjectId || 'all') === selectedSubjectId
  ));
  const selectedSubject = subjectOptions.find((subject) => subject.id === selectedSubjectId);
  const activeTopic = subjectTopics.find((topic) => topic.name === selectedTopic);

  const handleSyllabusSwitch = async (syllabusId) => {
    try {
      await switchSubject(syllabusId);
      setQuizError('');
    } catch (error) {
      setQuizError(error.message || 'Could not switch the active syllabus.');
    }
  };

  useEffect(() => {
    const syllabusTopics = activeSyllabus?.topics || [];
    const queryTopic = searchParams.get('topic');
    const requestedTopic = queryTopic && syllabusTopics.find((topic) => (
      topic.name.toLowerCase().includes(queryTopic.toLowerCase())
    ));
    const nextSubjectId = requestedTopic?.subjectId
      || searchParams.get('subject')
      || activeSyllabus?.subjects?.[0]?.id
      || syllabusTopics[0]?.subjectId
      || 'all';
    const firstTopic = syllabusTopics.find((topic) => (
      (topic.subjectId || 'all') === nextSubjectId
    ));
    setSelectedSubjectId(nextSubjectId);
    setSelectedTopic(requestedTopic?.name || firstTopic?.name || '');
  }, [activeSyllabus, activeSyllabusId, searchParams]);

  useEffect(() => {
    if (activeTopic) {
      loadQuiz(selectedTopic, difficulty);
    }
  }, [activeTopic?.name, selectedSubjectId, selectedTopic, difficulty]);

  const loadQuiz = async (topic, diff) => {
    setLoading(true);
    setQuizError('');
    setQuestions([]);
    setQuizSubmitted(false);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setScoreResult(null);
    setAssessmentMode('standard');

    try {
      const res = await requestFromApi('/assessment/generate', {
        method: 'POST',
        body: JSON.stringify({
          topic,
          syllabusId: activeSyllabusId,
          subject: selectedSubject?.name,
          difficulty: diff,
          count: 5
        })
      });
      if (!res?.questions?.length) {
        throw new Error('No questions were returned for this chapter.');
      }
      setQuestions(res.questions);
      setAssessmentMode(res.assessmentMode || 'standard');
    } catch (error) {
      setQuizError(error.message || 'Could not generate an assessment for this chapter.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (optIndex) => {
    if (quizSubmitted) return;
    const currentQ = questions[currentIndex];
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optIndex
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setQuizError('');
    try {
      const res = await requestFromApi('/assessment/submit', {
        method: 'POST',
        body: JSON.stringify({
          topic: selectedTopic,
          syllabusId: activeSyllabusId,
          answers: selectedAnswers
        })
      });
      setScoreResult(res);
      setQuizSubmitted(true);

      if (res.scorePercentage >= 60) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      if (user && res.profileUpdate) {
        setUser((prev) => ({ ...prev, ...res.profileUpdate }));
      }
    } catch (error) {
      setQuizError(error.message || 'Could not submit this assessment.');
    } finally {
      setLoading(false);
    }
  };

  const currentQ = questions[currentIndex];
  const allAnswered = questions.length > 0 && questions.every((q) => selectedAnswers[q.id] !== undefined);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
            <BrainCircuit className="w-3.5 h-3.5" />
            AI Diagnostic Module
          </div>
          <h1 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
            Topic Assessment & AI Quiz Generator
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Up to 5 multiple-choice questions per topic to pinpoint weak spots and recalibrate your Academic GPS.
          </p>
        </div>

        {/* Subject Selector & Difficulty */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Subject Switcher */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
            <select
              value={activeSyllabusId}
              onChange={(e) => handleSyllabusSwitch(e.target.value)}
              className="text-xs font-bold text-slate-800 bg-transparent border-none focus:outline-none cursor-pointer pr-2 max-w-[160px] truncate"
            >
              {syllabusList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subjectName}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Selector */}
          <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1.5">Level:</span>
            {['Easy', 'Medium', 'Hard'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setDifficulty(lvl)}
                className={`px-3 py-1 text-xs font-bold rounded-xl transition ${
                  difficulty === lvl
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeSyllabus?.syllabusSource && (
        <p className="text-xs text-slate-500">
          Curriculum scope: {activeSyllabus.syllabusVersion}.{' '}
          <a
            href={activeSyllabus.syllabusSource}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-blue-700 underline underline-offset-2"
          >
            View official syllabus
          </a>
        </p>
      )}

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Choose assessment subject and chapter">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Assessment subjects">
          {subjectOptions.map((subject) => (
            <button
              key={subject.id}
              type="button"
              role="tab"
              aria-selected={selectedSubjectId === subject.id}
              onClick={() => {
                setSelectedSubjectId(subject.id);
                setQuestions([]);
                setQuizError('');
                const firstTopic = activeSyllabusTopics.find((topic) => (
                  (topic.subjectId || 'all') === subject.id
                ));
                setSelectedTopic(firstTopic?.name || '');
              }}
              className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                selectedSubjectId === subject.id
                  ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400'
              }`}
            >
              {subject.name}
            </button>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_2fr] md:items-center">
          <label className="space-y-1.5 text-xs font-semibold text-slate-600">
            {selectedSubject?.name || 'Subject'} chapter
            <select
              value={selectedTopic}
              onChange={(event) => setSelectedTopic(event.target.value)}
              disabled={!subjectTopics.length}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none disabled:bg-slate-100"
            >
              {!subjectTopics.length && <option value="">No chapters available</option>}
              {subjectTopics.map((topic) => (
                <option key={topic.id || topic.name} value={topic.name}>
                  {topic.unit ? `${topic.unit} — ` : ''}{topic.name}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <p className="font-bold text-slate-800">{activeTopic?.name || 'Curriculum loading'}</p>
            {activeTopic?.subtopics?.length > 0 ? (
              <p className="mt-1 leading-5">
                Covers: {activeTopic.subtopics.join(' · ')}
              </p>
            ) : (
              <p className="mt-1 leading-5">
                {subjectTopics.length
                  ? 'Chapter topics will be used to focus your assessment.'
                  : 'This curriculum has no chapters yet. Add a syllabus to create assessments.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="glass-card rounded-3xl p-16 text-center">
          <Sparkles className="w-10 h-10 text-blue-600 animate-spin mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800">Generating AI Assessment...</h3>
          <p className="text-xs text-slate-500 mt-1">Crafting university standard MCQs for {selectedTopic}</p>
        </div>
      ) : quizError ? (
        <div className="glass-card rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center" role="alert">
          <AlertTriangle className="mx-auto mb-3 h-9 w-9 text-amber-600" />
          <h2 className="text-lg font-bold text-slate-900">Assessment unavailable</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">{quizError}</p>
          <button
            type="button"
            onClick={() => selectedTopic && loadQuiz(selectedTopic, difficulty)}
            disabled={!selectedTopic}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            Try again
          </button>
        </div>
      ) : quizSubmitted && scoreResult ? (
        /* Quiz Completion & Topic-Wise Score Result Screen */
        <div className="glass-card rounded-3xl p-8 max-w-3xl mx-auto border border-blue-200/90 shadow-xl">
          <div className="text-center pb-6 border-b border-slate-200/80">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-heading font-black text-slate-900">
              Assessment Completed: {scoreResult.topic}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {scoreResult.assessmentMode === 'syllabus_fallback'
                ? 'Syllabus check only — mastery tracking was not changed.'
                : 'Academic GPS Telemetry Updated'}
            </p>

            <div className="mt-6 flex items-center justify-center gap-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 w-36">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  {scoreResult.assessmentMode === 'syllabus_fallback' ? 'Syllabus recall' : 'Score'}
                </p>
                <p className="text-3xl font-black text-blue-600 mt-1">
                  {scoreResult.scorePercentage}%
                </p>
                <p className="text-[11px] text-slate-500">{scoreResult.correctCount} / {scoreResult.totalQuestions} Correct</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 w-36">
                <p className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider">
                  {scoreResult.assessmentMode === 'syllabus_fallback' ? 'Assessment type' : 'Status'}
                </p>
                <p className="text-xl font-black text-emerald-700 mt-2">
                  {scoreResult.assessmentMode === 'syllabus_fallback'
                    ? 'Syllabus check'
                    : scoreResult.scorePercentage >= 60 ? 'Mastered' : 'Needs Practice'}
                </p>
                <p className="text-[11px] text-emerald-600 font-medium">
                  {scoreResult.assessmentMode === 'syllabus_fallback' ? 'Not a mastery score' : `Difficulty: ${difficulty}`}
                </p>
              </div>
            </div>
            {scoreResult.assessmentMode === 'syllabus_fallback' && (
              <p className="mx-auto mt-4 max-w-xl text-xs text-amber-700">
                AI quiz generation is currently unavailable. These questions check whether concepts are listed under this chapter; they do not test subject knowledge.
              </p>
            )}
          </div>

          {/* Feedback & Detailed breakdown */}
          <div className="py-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Topic-Wise Score Breakdown
            </h3>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-600" />
                <span className="font-bold text-sm text-slate-900">{scoreResult.topic}</span>
              </div>
              <span className="text-sm font-black text-blue-600">{scoreResult.scorePercentage}%</span>
            </div>

            {scoreResult.detailedFeedback && (
              <div className="mt-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Detailed Question Review:
                </h4>
                {scoreResult.detailedFeedback.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border text-xs ${
                      item.isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-red-50/50 border-red-200'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {item.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : questions.length > 0 ? (
                        <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      ) : (
                        <div className="glass-card rounded-3xl border border-slate-200 p-10 text-center">
                          <BookOpen className="mx-auto mb-3 h-9 w-9 text-blue-600" />
                          <h2 className="text-lg font-bold text-slate-900">Choose a subject and chapter</h2>
                          <p className="mt-2 text-sm text-slate-600">
                            {activeSyllabus?.syllabusSource
                              ? 'Physics, Chemistry, and Mathematics are organized as separate JEE subjects.'
                              : 'Add or select a syllabus with chapters to start an assessment.'}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-slate-900">
                          Q{idx + 1}: {item.question}
                        </p>
                        <p className="mt-1 text-slate-700">
                          Correct: <span className="font-bold text-emerald-700">{item.options[item.correctChoice]}</span>
                        </p>
                        {item.explanation && (
                          <p className="mt-1.5 text-slate-500 italic bg-white/70 p-2 rounded-lg border border-slate-200/60">
                            💡 {item.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => loadQuiz(selectedTopic, difficulty)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Retake Test
            </button>

            <button
              onClick={() => navigate('/roadmap')}
              className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-glow hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Compass className="w-4 h-4" /> View Updated GPS Roadmap
            </button>
          </div>
        </div>
      ) : (
        /* Active MCQ Quiz Question Display */
        <div className="glass-card rounded-3xl p-8 max-w-3xl mx-auto border border-slate-200/90 shadow-xl">
          {/* Progress Bar & Counter */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                {selectedTopic}
              </span>
              <span className="text-xs text-slate-400">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>
            <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text */}
          {assessmentMode === 'syllabus_fallback' && (
            <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800" role="status">
              AI quiz generation is unavailable, so this is a syllabus-alignment check, not a subject-mastery assessment.
            </p>
          )}
          {currentQ && (
            <div>
              <h2 className="text-xl font-heading font-black text-slate-900 leading-snug mb-6">
                {currentQ.question}
              </h2>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {currentQ.options?.map((option, optIdx) => {
                  const isSelected = selectedAnswers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full p-4 rounded-2xl border text-left text-sm font-semibold transition flex items-center justify-between ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/80 text-blue-900 shadow-sm ring-2 ring-blue-500/30'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                            isSelected
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'border-slate-300 text-slate-400'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </div>
                        <span>{option}</span>
                      </div>
                      {isSelected && <Check className="w-5 h-5 text-blue-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Navigation & Submit Buttons */}
              <div className="pt-6 border-t border-slate-200/80 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 transition"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </button>

                <div className="flex items-center gap-3">
                  {currentIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-glow hover:bg-blue-700 flex items-center gap-1.5 transition"
                    >
                      Next Question <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={!allAnswered || loading}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-glow hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Submit Assessment
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
