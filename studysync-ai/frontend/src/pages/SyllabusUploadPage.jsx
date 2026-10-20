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
  Cpu,
  Trash2,
  Plus,
  Sliders,
  Search,
  Eye,
  BookMarked,
  Download,
  Calendar,
  Award,
  Filter
} from 'lucide-react';
import { useCurriculum } from '../context/CurriculumContext';

const PRESET_SYLLABI = {
  'Operating Systems (CS-503)': `Course: Operating Systems (CS-503)
Unit 1: Process Management & CPU Scheduling
Process concept, Process Control Block (PCB), Process states, Context switching. CPU Scheduling: FCFS, Shortest Job First (SJF), Priority Scheduling, Round Robin, Multilevel Queue Scheduling.

Unit 2: Process Synchronization & Concurrency
Critical Section Problem, Race Conditions, Peterson's Solution, Hardware Synchronization, Semaphores, Classic Synchronization Problems: Bounded-Buffer, Readers-Writers, Dining Philosophers.

Unit 3: Deadlocks & Handling Strategies
System model, Deadlock characterization, Necessary conditions. Handling strategies: Deadlock prevention, Deadlock avoidance (Banker's Algorithm), Deadlock detection and recovery.

Unit 4: Memory Management & Virtual Memory
Logical vs Physical address space, Swapping, Contiguous memory allocation, Paging, Segmentation. Virtual memory: Demand paging, Page replacement algorithms (FIFO, Optimal, LRU), Thrashing.

Unit 5: Storage & File Systems
File concept, Access methods, Directory structure, File system mounting, Allocation methods (Contiguous, Linked, Indexed), Disk scheduling (FCFS, SSTF, SCAN, C-SCAN).`,

  'Computer Networks (CS-502)': `Course: Computer Networks (CS-502)
Unit 1: OSI & TCP/IP Layered Architecture
Network types (LAN, WAN, MAN), Network Topologies, Physical media, Layered tasks, OSI 7-layer reference model vs TCP/IP 4-layer architecture, Packet switching vs Circuit switching.

Unit 2: Data Link Layer & Flow Control
Framing, Error Detection and Correction: Parity, Checksum, CRC (Cyclic Redundancy Check), Flow Control Protocols: Stop-and-Wait, Sliding Window, Go-Back-N, Selective Repeat ARQ.

Unit 3: Network Layer & Routing Protocols
IPv4 addressing, Subnetting, CIDR, NAT, IPv6 transition, Routing Algorithms: Distance Vector (Bellman-Ford), Link State (Dijkstra's OSPF), BGP path vector, ICMP control messages.

Unit 4: Transport Layer & Congestion Control
Port addressing, TCP vs UDP comparison, TCP 3-way handshake, TCP connection teardown, TCP Flow control (sliding window), TCP Congestion control: Slow start, Congestion avoidance, Fast retransmit.

Unit 5: Application Layer Protocols
DNS (Domain Name System) resolution hierarchy, HTTP/1.1 vs HTTP/2 vs HTTP/3, SMTP/POP3/IMAP email architecture, FTP client-server model, Socket programming foundations.`,

  'Machine Learning & AI (CS-601)': `Course: Machine Learning & Intelligent Systems (CS-601)
Unit 1: Supervised Learning & Regression
Linear Regression, Cost function, Gradient Descent, Polynomial Regression, Logistic Regression for Classification, Regularization (L1 Lasso, L2 Ridge) to prevent overfitting.

Unit 2: Tree-Based Models & Ensemble Techniques
Decision Trees, Entropy, Information Gain, Gini Impurity, Random Forests, Bagging, Boosting algorithms (AdaBoost, Gradient Boosting, XGBoost).

Unit 3: Unsupervised Learning & Clustering
K-Means Clustering, Elbow method, Hierarchical Clustering (Dendrograms), Dimensionality Reduction: Principal Component Analysis (PCA), t-SNE.

Unit 4: Deep Learning & Neural Networks
Perceptrons, Multilayer Perceptrons (MLP), Activation functions (Sigmoid, ReLU, LeakyReLU), Backpropagation algorithm, Loss functions, Cross-entropy.

Unit 5: Model Evaluation & Validation
Cross-validation (k-fold), Confusion matrix, Precision, Recall, F1-Score, ROC-AUC curves, Hyperparameter tuning (GridSearch, RandomSearch), Model fairness and bias.`,

  'Cloud Computing & DevOps (CS-604)': `Course: Cloud Computing & Distributed Infrastructure (CS-604)
Unit 1: Cloud Architecture & Service Models
Cloud computing paradigms, IaaS vs PaaS vs SaaS, Public vs Private vs Hybrid clouds, Virtualization: Hypervisors, Hardware abstraction, Multi-tenancy models.

Unit 2: Containerization & Microservices
Docker container architecture, Dockerfile syntax, Container image registries, Microservices design patterns vs monolithic backends, API Gateways.

Unit 3: Kubernetes Container Orchestration
Kubernetes cluster architecture: Master node vs Worker nodes, Pods, Deployments, ReplicaSets, Services, Ingress controllers, Horizontal Pod Autoscaling (HPA).

Unit 4: CI/CD Pipelines & Infrastructure as Code (IaC)
Continuous Integration & Continuous Deployment workflows, GitHub Actions, Terraform declarative syntax, Ansible configuration management.

Unit 5: Cloud Security, Reliability & Serverless
Shared responsibility model, IAM access control, Zero Trust architecture, AWS Lambda / Serverless functions, SRE reliability & disaster recovery.`
};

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
    datasetCatalog,
    datasetLoading,
    datasetMetadata,
    fetchDatasetCatalog,
    importFromDataset,
    loadDatasetDemoSuite,
    getDatasetCourseDetails,
    loadingCurriculum
  } = useCurriculum();

  const [loading, setLoading] = useState(false);
  const [subjectName, setSubjectName] = useState('Operating Systems (CS-503)');
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState(PRESET_SYLLABI['Operating Systems (CS-503)']);
  const [activeTab, setActiveTab] = useState('dataset'); // 'dataset' | 'text' | 'file' | 'custom' | 'manage'
  const [notification, setNotification] = useState('');
  const [expandedModules, setExpandedModules] = useState({});

  // Dataset catalog state
  const [datasetSearch, setDatasetSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [previewCourse, setPreviewCourse] = useState(null);
  const [loadingPreview, setLoadingPreview] = useState(false);

  // Advanced Custom Module Builder state
  const [customSubjectName, setCustomSubjectName] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [customSemester, setCustomSemester] = useState('5th Semester');
  const [customCredits, setCustomCredits] = useState(4);
  const [customTotalMarks, setCustomTotalMarks] = useState('100 Marks');
  const [customTargetDate, setCustomTargetDate] = useState('2026-11-20');
  const [customModules, setCustomModules] = useState([
    { name: 'Unit 1: Core Theoretical Foundations', weightage: 25, status: 'mastered', subtopics: 'Principles, Architecture, Baseline Definitions' },
    { name: 'Unit 2: Analytical Models & Algorithms', weightage: 25, status: 'in-progress', subtopics: 'Core Algorithms, Complexity Proofs, State Diagrams' },
    { name: 'Unit 3: Advanced Optimization & Trade-offs', weightage: 25, status: 'weak', subtopics: 'Performance Tuning, Concurrency, Fault Tolerance' },
    { name: 'Unit 4: University Exam Problems & Case Studies', weightage: 25, status: 'weak', subtopics: 'High-Frequency Numerical Problems, Past Year Trends' }
  ]);

  // Load dataset catalog on mount
  useEffect(() => {
    fetchDatasetCatalog('', 'all', 'all');
  }, [fetchDatasetCatalog]);

  // Sync active syllabus title
  useEffect(() => {
    if (activeSyllabus?.subjectName) {
      setSubjectName(activeSyllabus.subjectName);
    }
  }, [activeSyllabus]);

  // Handle dataset search filtering with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDatasetCatalog(datasetSearch, selectedCategory, selectedSemester);
    }, 250);
    return () => clearTimeout(timer);
  }, [datasetSearch, selectedCategory, selectedSemester, fetchDatasetCatalog]);

  const toggleModule = (idx) => {
    setExpandedModules((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (file.name) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_\-]/g, ' ');
        setSubjectName(cleanName.replace(/syllabus|curriculum|dataset/gi, '').trim() || cleanName);
        if (file.name.toLowerCase().includes('dataset')) {
          setNotification("DCRUST 253-Page Syllabus Dataset detected! You can parse it or explore all 90+ subjects in the 'Dataset Catalog' tab.");
          setTimeout(() => setNotification(''), 6000);
        }
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      if (file.name) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_\-]/g, ' ');
        setSubjectName(cleanName.replace(/syllabus|curriculum|dataset/gi, '').trim() || cleanName);
        if (file.name.toLowerCase().includes('dataset')) {
          setNotification("DCRUST 253-Page Syllabus Dataset detected! You can parse it or explore all 90+ subjects in the 'Dataset Catalog' tab.");
          setTimeout(() => setNotification(''), 6000);
        }
      }
    }
  };

  const handleLoadPreset = (name) => {
    setSubjectName(name);
    setRawText(PRESET_SYLLABI[name] || '');
    setActiveTab('text');
  };

  // 1-Click Import from Syllabus Dataset
  const handleImportCourse = async (courseId) => {
    setLoading(true);
    try {
      const imported = await importFromDataset(courseId);
      if (imported) {
        setNotification(`Successfully imported and activated "${imported.subjectName}" into your GPS!`);
        setTimeout(() => setNotification(''), 5000);
      }
    } catch (err) {
      setNotification('Failed to import course from dataset.');
    } finally {
      setLoading(false);
    }
  };

  // 1-Click Load Dataset Demo Suite
  const handleLoadDemoSuite = async () => {
    setLoading(true);
    try {
      const res = await loadDatasetDemoSuite();
      if (res) {
        setNotification(`⚡ Demo Suite Activated! Loaded ${res.importedCourses?.length || 10} university courses directly from syllabus dataset.pdf!`);
        setTimeout(() => setNotification(''), 6000);
      }
    } catch (err) {
      setNotification('Failed to load demo suite.');
    } finally {
      setLoading(false);
    }
  };

  // Preview Course Details Modal
  const handleOpenPreview = async (courseId) => {
    setLoadingPreview(true);
    try {
      const details = await getDatasetCourseDetails(courseId);
      if (details) {
        setPreviewCourse(details);
      }
    } catch (err) {
      console.error('Error opening preview:', err);
    } finally {
      setLoadingPreview(false);
    }
  };

  const handleParseSyllabus = async (e) => {
    if (e) e.preventDefault();
    if (!selectedFile && !rawText.trim()) {
      setNotification('Please select a file or paste syllabus text to analyze.');
      setTimeout(() => setNotification(''), 4000);
      return;
    }

    setLoading(true);
    setNotification('');

    const formData = new FormData();
    formData.append('subjectName', subjectName.trim() || 'Custom University Course');
    if (selectedFile) {
      formData.append('file', selectedFile);
    }
    if (rawText.trim()) {
      formData.append('rawText', rawText.trim());
    }

    try {
      const parsedSyllabus = await extractSyllabus(formData);
      if (parsedSyllabus) {
        setNotification(`Success! Extracted ${parsedSyllabus.topics?.length || 0} modules for ${parsedSyllabus.subjectName}. Active GPS roadmap updated!`);
        const exp = {};
        parsedSyllabus.topics?.forEach((_, i) => (exp[i] = true));
        setExpandedModules(exp);
        setTimeout(() => setNotification(''), 5000);
      }
    } catch (err) {
      console.error('Extraction failed:', err);
      setNotification('Extraction error. Please verify backend connectivity.');
    } finally {
      setLoading(false);
    }
  };

  // Custom Module Builder handlers
  const handleAddModule = () => {
    setCustomModules((prev) => [
      ...prev,
      {
        name: `Unit ${prev.length + 1}: Emerging Topics & Advanced Synthesis`,
        weightage: 20,
        status: 'weak',
        subtopics: 'Domain Formulations, Numerical Approximations, Examination Case Studies'
      }
    ]);
  };

  const handleRemoveModule = (index) => {
    if (customModules.length <= 1) return;
    setCustomModules((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleModuleChange = (index, field, value) => {
    setCustomModules((prev) =>
      prev.map((mod, idx) => (idx === index ? { ...mod, [field]: value } : mod))
    );
  };

  const totalWeightageCalc = customModules.reduce((acc, m) => acc + (parseInt(m.weightage) || 0), 0);

  const handleAutoBalanceWeights = () => {
    const count = customModules.length;
    if (count === 0) return;
    const base = Math.floor(100 / count);
    const remainder = 100 - base * count;
    setCustomModules((prev) =>
      prev.map((m, idx) => ({
        ...m,
        weightage: idx === 0 ? base + remainder : base
      }))
    );
  };

  const handleSaveCustomCurriculum = async (e) => {
    e.preventDefault();
    if (!customSubjectName.trim()) {
      setNotification('Please specify a subject name.');
      return;
    }
    setLoading(true);
    try {
      const formattedTopics = customModules.map((m, idx) => ({
        name: m.name.trim() || `Unit ${idx + 1}`,
        status: m.status || (idx === 0 ? 'mastered' : 'weak'),
        weightage: `${m.weightage}%`,
        subtopics: typeof m.subtopics === 'string'
          ? m.subtopics.split(',').map((s) => s.trim()).filter(Boolean)
          : m.subtopics
      }));

      await addCustomSubject({
        subjectName: customSubjectName.trim(),
        code: customCode.trim() || `SUB-${Math.floor(Math.random() * 800 + 100)}`,
        semester: customSemester,
        credits: parseInt(customCredits) || 4,
        totalWeightage: customTotalMarks,
        targetExamDate: customTargetDate,
        topics: formattedTopics
      });

      setNotification(`Created and activated custom course: ${customSubjectName}!`);
      setTimeout(() => setNotification(''), 5000);
    } catch (err) {
      setNotification('Failed to create custom curriculum.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Hero Banner with Syllabus Dataset Reference */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B132B] via-[#1C2541] to-[#3A506B] p-7 md:p-8 text-white shadow-xl">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/30">
              <Database className="w-3.5 h-3.5 text-blue-400" />
              Syllabus Dataset (PDF) Reference Engine • 253 Pages
            </div>
            <h1 className="text-3xl lg:text-4xl font-heading font-black tracking-tight text-white">
              University Curriculum & Syllabus Center
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Explore 90+ accredited university courses indexed directly from <strong className="text-white underline decoration-blue-400 font-semibold">syllabus dataset.pdf</strong>, or upload your own curriculum, or design custom multi-unit subjects with exam weightings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={handleLoadDemoSuite}
              disabled={loading}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
              title="Loads 10 benchmark courses from syllabus dataset.pdf"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              ⚡ Load Dataset Demo Suite
            </button>

            <button
              onClick={() => setActiveTab('dataset')}
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider backdrop-blur-md border border-white/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-blue-300" />
              Browse 90+ Courses
            </button>
          </div>
        </div>

        {/* Quick status pill bar */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Dataset Source: <strong>DCRUST B.Tech Curriculum (Murthal)</strong>
            </span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span>Total Catalog: <strong>{datasetMetadata?.total || 94} Courses</strong></span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span>Active in GPS: <strong className="text-amber-300">{syllabusList.length} Subjects</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400">Current Active:</span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-200 font-bold border border-blue-400/30 text-xs truncate max-w-[200px]">
              {activeSyllabus?.subjectName || 'Operating Systems'}
            </span>
          </div>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold flex items-center justify-between shadow-sm animate-scale-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification('')} className="text-blue-500 hover:text-blue-800">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="space-y-6">
        {/* Navigation Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex flex-wrap items-center gap-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('dataset')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'dataset'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Syllabus Dataset Catalog</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'dataset' ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {datasetCatalog.length || 94}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('file')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'file'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>Upload PDF / File</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('text')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'text'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Paste Syllabus Text</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('custom')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'custom'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Custom Subject Studio</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('manage')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'manage'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>My Subjects ({syllabusList.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 text-xs text-slate-500 font-medium">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>Turn-by-turn Academic GPS synced</span>
          </div>
        </div>

        {/* TAB 1: SYLLABUS DATASET CATALOG (94 COURSES) */}
        {activeTab === 'dataset' && (
          <div className="space-y-6">
            {/* Search and Filters Bar */}
            <div className="glass-card rounded-2xl p-5 space-y-4">
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={datasetSearch}
                    onChange={(e) => setDatasetSearch(e.target.value)}
                    placeholder="Search by subject name, code, or keyword (e.g. Programming, Physics, Math, Electrical, Compiler, Java)..."
                    className="w-full pl-10 pr-4 py-2.5 text-xs font-medium rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  />
                  {datasetSearch && (
                    <button
                      onClick={() => setDatasetSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="all">All Categories</option>
                    <option value="engineering science">Engineering Sciences</option>
                    <option value="basic science">Basic Sciences</option>
                    <option value="humanities">Humanities</option>
                    <option value="professional core">Professional Core</option>
                  </select>

                  <button
                    onClick={() => {
                      setDatasetSearch('');
                      setSelectedCategory('all');
                      setSelectedSemester('all');
                      fetchDatasetCatalog('', 'all', 'all');
                    }}
                    className="p-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold transition"
                    title="Reset Filters"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Filter Tag Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Filter className="w-3 h-3" /> Quick Filter:
                </span>
                {[
                  { label: 'All Subjects', query: '', cat: 'all' },
                  { label: '💻 Computer Science', query: 'CSE', cat: 'all' },
                  { label: '📐 Mathematics', query: 'Math', cat: 'all' },
                  { label: '⚛️ Physics & Optics', query: 'Physics', cat: 'all' },
                  { label: '⚡ Electrical / Electronics', query: 'Electrical', cat: 'all' },
                  { label: '🗣️ English & Humanities', query: 'HUM', cat: 'all' },
                  { label: '⚙️ Mechanical & Graphics', query: 'ME', cat: 'all' }
                ].map((pill, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDatasetSearch(pill.query);
                      setSelectedCategory(pill.cat);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition cursor-pointer ${
                      datasetSearch === pill.query && selectedCategory === pill.cat
                        ? 'bg-blue-600 text-white border-blue-600 font-bold'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>
                  Showing <strong>{datasetCatalog.length}</strong> university courses from dataset (PDF reference)
                </span>
                <span className="text-slate-400">
                  Click 'Import & Activate' to load turn-by-turn GPS roadmap
                </span>
              </div>

              {datasetLoading ? (
                <div className="p-12 text-center rounded-2xl bg-white border border-slate-200">
                  <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-700">Searching University Dataset Catalog...</p>
                </div>
              ) : datasetCatalog.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 space-y-3">
                  <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="text-sm font-bold text-slate-700">No matching subjects found</h3>
                  <p className="text-xs text-slate-400">Try adjusting your search query or reset filters.</p>
                  <button
                    onClick={() => {
                      setDatasetSearch('');
                      setSelectedCategory('all');
                    }}
                    className="px-4 py-2 text-xs font-bold bg-blue-600 text-white rounded-xl"
                  >
                    Clear Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {datasetCatalog.map((course, idx) => {
                    const isAlreadyActive = activeSyllabusId === course.id;
                    const isImported = syllabusList.some((s) => s.id === course.id);

                    return (
                      <div
                        key={`${course.id}_${idx}`}
                        className={`rounded-2xl p-5 border transition flex flex-col justify-between space-y-4 ${
                          isAlreadyActive
                            ? 'bg-blue-50/50 border-blue-400 shadow-md ring-2 ring-blue-500/20'
                            : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
                        }`}
                      >
                        <div className="space-y-2.5">
                          {/* Course Code & Tags */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 font-mono font-bold text-xs">
                              {course.code}
                            </span>
                            <span className="text-[10px] font-semibold text-slate-500 px-2 py-0.5 rounded-full bg-slate-100 truncate max-w-[150px]">
                              {course.category}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="font-heading font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                            {course.title}
                          </h3>

                          {/* Semester & Credits Info */}
                          <div className="flex items-center gap-3 text-[11px] text-slate-500">
                            <span>Credits: <strong className="text-slate-800">{course.credits}</strong></span>
                            <span>•</span>
                            <span>Total: <strong className="text-slate-800">{course.totalWeightage || '100 Marks'}</strong></span>
                            <span>•</span>
                            <span>Pages: <strong className="text-slate-800">{course.startPage}-{course.endPage}</strong></span>
                          </div>

                          {/* Sample Units Preview */}
                          {course.sampleTopics && course.sampleTopics.length > 0 && (
                            <div className="pt-2 border-t border-slate-100 space-y-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Modules ({course.unitsCount} Units):
                              </span>
                              <div className="space-y-0.5">
                                {course.sampleTopics.map((top, idx) => (
                                  <div key={idx} className="flex items-center gap-1.5 text-slate-600 text-[11px] truncate">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                    <span className="truncate">{top}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                          <button
                            onClick={() => handleImportCourse(course.id)}
                            disabled={loading}
                            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                              isAlreadyActive
                                ? 'bg-emerald-600 text-white'
                                : isImported
                                ? 'bg-slate-100 text-blue-700 hover:bg-blue-50'
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                            }`}
                          >
                            {isAlreadyActive ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Active GPS
                              </>
                            ) : isImported ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Switch To Subject
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" /> Import & Activate
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => handleOpenPreview(course.id)}
                            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition"
                            title="Inspect Full Syllabus Outline & Textbooks"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: UPLOAD PDF FILE */}
        {activeTab === 'file' && (
          <div className="glass-card rounded-3xl p-6 space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">Upload University Syllabus Document</h2>
              <p className="text-xs text-slate-500 mt-1">
                Upload your college curriculum PDF (including multi-page university datasets like <strong className="text-blue-600">syllabus dataset.pdf</strong>) or text outline.
              </p>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition ${
                dragOver
                  ? 'border-blue-600 bg-blue-50/50'
                  : 'border-slate-300 hover:border-blue-400 bg-slate-50/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex flex-col items-center justify-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-100/70 text-blue-600 flex items-center justify-center shadow-xs">
                  <FileUp className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {selectedFile ? selectedFile.name : 'Click to browse or drag and drop your Syllabus PDF'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Supports DCRUST syllabus dataset.pdf, university curriculums, and lecture outlines (up to 50MB)
                  </p>
                </div>
                {selectedFile && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> File Selected ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Subject Title (or leave blank to auto-detect from PDF header):
              </label>
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="e.g. Programming for Problem Solving, Semiconductor Physics, English Language Skills"
                className="w-full px-4 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={handleParseSyllabus}
              disabled={loading || !selectedFile}
              className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                loading || !selectedFile
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer'
              }`}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Analyzing Syllabus PDF & Building GPS Roadmap...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze PDF & Generate GPS Route
                </>
              )}
            </button>
          </div>
        )}

        {/* TAB 3: PASTE TEXT */}
        {activeTab === 'text' && (
          <div className="glass-card rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Paste Syllabus Outline</h2>
                <p className="text-xs text-slate-500 mt-0.5">Quickly paste course units or use 1-click university presets below.</p>
              </div>
              <button
                type="button"
                onClick={() => setRawText('')}
                className="text-xs font-semibold text-slate-400 hover:text-red-500"
              >
                Clear Text
              </button>
            </div>

            {/* Presets */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                1-Click Presets:
              </label>
              <div className="flex flex-wrap items-center gap-1.5">
                {Object.keys(PRESET_SYLLABI).map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => handleLoadPreset(name)}
                    className={`px-3 py-1.5 text-xs rounded-xl border transition flex items-center gap-1.5 cursor-pointer ${
                      subjectName === name
                        ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <BookOpen className="w-3 h-3 shrink-0" />
                    <span>{name.split('(')[0].trim()}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Course Title
              </label>
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="e.g. Operating Systems, Advanced Algorithms, Machine Learning"
                className="w-full px-4 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Syllabus Outline (Units, Modules, Subtopics)
              </label>
              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                rows={10}
                placeholder="Unit 1: Process Management...&#10;Unit 2: Concurrency...&#10;Unit 3: Deadlocks..."
                className="w-full p-4 text-xs font-mono border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50/50 leading-relaxed"
              />
            </div>

            <button
              onClick={handleParseSyllabus}
              disabled={loading || !rawText.trim()}
              className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                loading || !rawText.trim()
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer'
              }`}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Parsing Text & Structuring Curriculum...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Parse Text & Generate GPS Roadmap
                </>
              )}
            </button>
          </div>
        )}

        {/* TAB 4: ADVANCED CUSTOM SUBJECT STUDIO */}
        {activeTab === 'custom' && (
          <form onSubmit={handleSaveCustomCurriculum} className="glass-card rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-600" />
                  Advanced Subject Customizer & Module Studio
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Design fully custom university courses with exact unit weightings, difficulty levels, and target exam deadlines.
                </p>
              </div>

              {/* Weightage Balancer Badge */}
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  totalWeightageCalc === 100
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-amber-50 text-amber-700 border-amber-300'
                }`}>
                  Weightage Sum: {totalWeightageCalc}% / 100%
                </span>
                <button
                  type="button"
                  onClick={handleAutoBalanceWeights}
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Auto-Balance
                </button>
              </div>
            </div>

            {/* Course Meta Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject Name *</label>
                <input
                  type="text"
                  required
                  value={customSubjectName}
                  onChange={(e) => setCustomSubjectName(e.target.value)}
                  placeholder="e.g. Distributed Computing"
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Code</label>
                <input
                  type="text"
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  placeholder="e.g. CSE-421C"
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Semester</label>
                <select
                  value={customSemester}
                  onChange={(e) => setCustomSemester(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option>1st Semester</option>
                  <option>2nd Semester</option>
                  <option>3rd Semester</option>
                  <option>4th Semester</option>
                  <option>5th Semester</option>
                  <option>6th Semester</option>
                  <option>7th Semester</option>
                  <option>8th Semester</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Exam Date</label>
                <input
                  type="date"
                  value={customTargetDate}
                  onChange={(e) => setCustomTargetDate(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>

            {/* Custom Modules List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Course Units & Exam Weightages ({customModules.length} Modules):
                </span>
                <button
                  type="button"
                  onClick={handleAddModule}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Unit
                </button>
              </div>

              <div className="space-y-3">
                {customModules.map((module, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 transition hover:border-slate-300"
                  >
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="flex-1 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs shrink-0">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={module.name}
                          onChange={(e) => handleModuleChange(idx, 'name', e.target.value)}
                          placeholder={`Unit ${idx + 1} Title`}
                          className="w-full font-bold text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Weightage Input */}
                        <div className="flex items-center gap-1.5">
                          <label className="text-[11px] font-semibold text-slate-500">Weight:</label>
                          <input
                            type="number"
                            min="5"
                            max="80"
                            value={module.weightage}
                            onChange={(e) => handleModuleChange(idx, 'weightage', parseInt(e.target.value) || 0)}
                            className="w-16 text-xs font-bold px-2 py-1 bg-white border border-slate-200 rounded-lg text-center"
                          />
                          <span className="text-xs font-bold text-slate-500">%</span>
                        </div>

                        {/* Status Toggle */}
                        <select
                          value={module.status}
                          onChange={(e) => handleModuleChange(idx, 'status', e.target.value)}
                          className="text-xs font-semibold px-2.5 py-1 bg-white border border-slate-200 rounded-lg cursor-pointer"
                        >
                          <option value="weak">⚠️ Weak Area</option>
                          <option value="in-progress">⏳ In-Progress</option>
                          <option value="mastered">✅ Mastered</option>
                        </select>

                        {/* Remove Module */}
                        <button
                          type="button"
                          onClick={() => handleRemoveModule(idx)}
                          disabled={customModules.length <= 1}
                          className="p-1.5 text-slate-400 hover:text-red-500 transition disabled:opacity-30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Subtopics input */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Subtopics (comma-separated):
                      </label>
                      <input
                        type="text"
                        value={module.subtopics}
                        onChange={(e) => handleModuleChange(idx, 'subtopics', e.target.value)}
                        placeholder="e.g. Definitions, Mathematical Proofs, Implementation, Solved Exam Questions"
                        className="w-full text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Roadmap milestones and quiz questions will automatically generate for this subject upon creation.
              </span>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition cursor-pointer"
              >
                {loading ? 'Creating Curriculum...' : 'Create & Activate Subject'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 5: MY SUBJECTS MANAGER */}
        {activeTab === 'manage' && (
          <div className="glass-card rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Manage Registered GPS Subjects</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Currently loaded in your personal Academic GPS. Switch between subjects or remove unused ones.
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                {syllabusList.length} Active Subjects
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {syllabusList.map((syl) => {
                const isActive = syl.id === activeSyllabusId;
                return (
                  <div
                    key={syl.id}
                    className={`p-5 rounded-2xl border transition flex flex-col justify-between space-y-4 ${
                      isActive
                        ? 'bg-blue-50/70 border-blue-400 shadow-md ring-2 ring-blue-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 font-mono text-[11px] font-bold text-slate-700">
                          {syl.code || 'SUB-101'}
                        </span>
                        {isActive && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                            <Check className="w-3 h-3" /> Active GPS
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading font-bold text-slate-900 text-sm">
                        {syl.subjectName}
                      </h3>

                      <div className="flex items-center gap-3 text-[11px] text-slate-500">
                        <span>{syl.topics?.length || 0} Modules</span>
                        <span>•</span>
                        <span>{syl.semester || '5th Sem'}</span>
                        <span>•</span>
                        <span>{syl.credits || 4} Credits</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                      {!isActive && (
                        <button
                          onClick={() => switchSubject(syl.id)}
                          className="flex-1 py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer"
                        >
                          Switch Active
                        </button>
                      )}
                      {isActive && (
                        <button
                          onClick={() => navigate('/roadmap')}
                          className="flex-1 py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5" /> Navigate Roadmap
                        </button>
                      )}

                      <button
                        onClick={() => deleteSubject(syl.id)}
                        disabled={syllabusList.length <= 1}
                        className="p-1.5 rounded-xl border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 transition disabled:opacity-30"
                        title="Delete Subject"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVE SYLLABUS TOPICS ACCORDION */}
        {activeSyllabus && (
          <div className="glass-card rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                  Active GPS Curriculum
                </span>
                <h3 className="text-lg font-heading font-black text-slate-900 mt-1">
                  {activeSyllabus.subjectName} ({activeSyllabus.code || 'Active'})
                </h3>
                <p className="text-xs text-slate-500">
                  {activeSyllabus.topics?.length || 0} Units • {activeSyllabus.credits || 4} Credits • {activeSyllabus.totalWeightage || '100 Marks'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const allExp = {};
                    activeSyllabus.topics?.forEach((_, i) => (allExp[i] = true));
                    setExpandedModules(allExp);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Expand All
                </button>
                <button
                  onClick={() => setExpandedModules({})}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Collapse
                </button>
                <button
                  onClick={() => navigate('/roadmap')}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  Open Turn-by-Turn GPS <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Accordion Units */}
            <div className="space-y-3">
              {activeSyllabus.topics?.map((topic, idx) => {
                const isOpen = !!expandedModules[idx];
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs transition"
                  >
                    <button
                      type="button"
                      onClick={() => toggleModule(idx)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50/80 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-bold text-slate-900 text-xs sm:text-sm">{topic.name}</p>
                          <p className="text-[10px] text-slate-400">
                            {topic.subtopics?.length || 0} subtopics • Weightage: {topic.weightage || '25%'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          topic.status === 'mastered'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : topic.status === 'in-progress'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {topic.status === 'mastered' ? 'Mastered' : topic.status === 'in-progress' ? 'In Progress' : 'Weak Area'}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-slate-100 bg-slate-50/40">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Key Subtopics & Learning Objectives:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {topic.subtopics?.map((sub, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                              <span>{sub}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* COURSE PREVIEW MODAL */}
      {previewCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-5 animate-scale-in">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-lg bg-blue-100 text-blue-900 font-mono font-bold text-xs">
                    {previewCourse.code}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 px-2 py-0.5 rounded-full bg-slate-100">
                    {previewCourse.category}
                  </span>
                </div>
                <h2 className="text-xl font-heading font-black text-slate-900">
                  {previewCourse.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {previewCourse.semester} • Credits: {previewCourse.credits} • Exam: {previewCourse.totalWeightage}
                </p>
              </div>

              <button
                onClick={() => setPreviewCourse(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Objectives */}
            {previewCourse.objectives && previewCourse.objectives.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-blue-600" /> Course Objectives:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 pl-2">
                  {previewCourse.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-500 font-bold">•</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Units breakdown */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-600" /> Complete Course Units ({previewCourse.topics?.length} Modules):
              </h4>
              <div className="space-y-2.5">
                {previewCourse.topics?.map((unit, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-xs text-slate-900">{unit.name}</h5>
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {unit.weightage || '25%'}
                      </span>
                    </div>
                    {unit.subtopics && unit.subtopics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {unit.subtopics.map((sub, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] px-2 py-1 bg-white text-slate-600 rounded-lg border border-slate-200"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* References */}
            {previewCourse.references && previewCourse.references.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <BookMarked className="w-3.5 h-3.5 text-blue-600" /> Prescribed University Textbooks & References:
                </h4>
                <ul className="space-y-1 text-xs text-slate-600 pl-2">
                  {previewCourse.references.map((ref, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-slate-400 font-mono text-[10px]">{i + 1}.</span>
                      <span>{ref}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-400">
                Source: DCRUST B.Tech Curriculum (Pages {previewCourse.startPage}-{previewCourse.endPage})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewCourse(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 hover:bg-slate-100"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleImportCourse(previewCourse.id);
                    setPreviewCourse(null);
                  }}
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Import & Activate GPS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
