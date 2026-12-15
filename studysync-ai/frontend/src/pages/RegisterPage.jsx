import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const fieldClass = 'block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100';

const institutionSuggestions = [
  'CBSE',
  'ICSE / ISC',
  'State Board',
  'IIT-JEE',
  'NEET-UG',
  'SSC',
  'UPSC',
  'GATE',
  'CUET',
  'CAT',
  'University / College',
];

const levelSuggestions = [
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Undergraduate',
  'Postgraduate',
  'Doctoral',
];

const examSuggestions = ['JEE', 'NEET', 'CBSE', 'ICSE', 'SSC', 'UPSC', 'GATE', 'CUET', 'CAT'];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    boardOrInstitute: '',
    gradeOrClass: '',
    branch: '',
    targetExam: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        boardOrInstitute: form.boardOrInstitute.trim(),
        gradeOrClass: form.gradeOrClass.trim(),
        branch: form.branch.trim() || 'General Curriculum',
        targetExam: form.targetExam.trim(),
      });
      navigate('/dashboard', { replace: true });
    } catch (registrationError) {
      setError(registrationError.message || 'We could not create your account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-slate-50 to-blue-50 p-4">
      <section className="w-full max-w-2xl space-y-6 rounded-3xl border border-white bg-white/95 p-6 shadow-xl shadow-slate-900/5 sm:p-9">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/20">
            <Compass size={23} />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">StudySync AI</p>
            <p className="text-xs text-slate-500">Your academic GPS</p>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-heading font-bold tracking-tight text-slate-900">
            Create your student account
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Tell us what you’re studying. Add any university, degree, board, or exam—your pathway can be customized.
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-slate-700">
              Full name
              <input
                autoComplete="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className={fieldClass}
                placeholder="Your name"
                required
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-slate-700">
              Email address
              <input
                autoComplete="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={fieldClass}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-slate-700 sm:col-span-2">
              Password
              <input
                autoComplete="new-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className={fieldClass}
                placeholder="At least 8 characters"
                minLength={8}
                required
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-slate-700">
              University, board, or institute
              <input
                name="boardOrInstitute"
                type="text"
                list="institution-suggestions"
                value={form.boardOrInstitute}
                onChange={handleChange}
                className={fieldClass}
                placeholder="Type any institution"
                required
              />
              <datalist id="institution-suggestions">
                {institutionSuggestions.map((institution) => <option key={institution} value={institution} />)}
              </datalist>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-slate-700">
              Class, degree, or study level
              <input
                name="gradeOrClass"
                type="text"
                list="level-suggestions"
                value={form.gradeOrClass}
                onChange={handleChange}
                className={fieldClass}
                placeholder="e.g. B.Tech, Year 2"
                required
              />
              <datalist id="level-suggestions">
                {levelSuggestions.map((level) => <option key={level} value={level} />)}
              </datalist>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-slate-700">
              Degree, department, or subjects
              <input
                name="branch"
                type="text"
                value={form.branch}
                onChange={handleChange}
                className={fieldClass}
                placeholder="e.g. B.Sc. Biology"
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-slate-700">
              Target exam or university assessment
              <input
                name="targetExam"
                type="text"
                list="exam-suggestions"
                value={form.targetExam}
                onChange={handleChange}
                className={fieldClass}
                placeholder="Type any exam or assessment"
                required
              />
              <datalist id="exam-suggestions">
                {examSuggestions.map((exam) => <option key={exam} value={exam} />)}
              </datalist>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:brightness-105 disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? 'Creating your account…' : 'Create account'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-violet-700 hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
