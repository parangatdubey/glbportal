import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Lock, Eye, EyeOff, Github, Chrome, ArrowRight, 
  CheckCircle2, UserPlus, LogIn, Briefcase, GraduationCap, 
  Mail, Phone, Hash, Calendar, MapPin, Save, UserCircle,
  LayoutDashboard, AlertCircle, MoreVertical, BookOpen, 
  Code, FileText, MessageSquare, Award, Globe, HelpCircle, LogOut,
  Folder, Settings, Calculator, Database, Network, Binary, 
  Cpu, Layers, Terminal, Sigma, GitBranch, ChevronLeft, Divide,
  ShieldCheck, UploadCloud, FilePlus, Trash2, ExternalLink, Download,
  Users, UserCheck, ShieldAlert, FastForward, Rocket, Trophy
} from 'lucide-react';

// Firebase chi mahiti import kara
import { initializeApp } from 'firebase/app';

import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  signInWithCustomToken
} from "firebase/auth";

import { getFirestore, doc, setDoc, getDoc, collection, addDoc, onSnapshot, getDocs } from 'firebase/firestore';

// --- Firebase Configuration ---
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD706RMCJJOpsecMUznfuo0liWb-A3C4UE",
  authDomain: "glb-placement-portal.firebaseapp.com",
  projectId: "glb-placement-portal",
  storageBucket: "glb-placement-portal.firebasestorage.app",
  messagingSenderId: "576201275260",
  appId: "1:576201275260:web:b929cf8a2c28bfb23f96f9",
  measurementId: "G-5C955CPZNH"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'glb-placement-portal-v1';

// --- Sahayak Components ---
const CpuIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/>
    <path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>
  </svg>
);

const placementFolders = [
  { id: 1, title: 'Aptitude Master', desc: 'Quantitative & Reasoning Prep', icon: Hash, color: 'from-amber-500/20' },
  { id: 2, title: 'Coding Hub', desc: 'DSA & Competitive Coding', icon: Code, color: 'from-blue-500/20' },
  { id: 3, title: 'Technical Core', desc: 'OS, DBMS, Networks Core', icon: CpuIcon, color: 'from-emerald-500/20' },
  { id: 4, title: 'Resume Builder', desc: 'ATS Friendly Templates', icon: FileText, color: 'from-purple-500/20' },
  { id: 5, title: 'Mock Interviews', desc: 'AI-Powered Practice', icon: MessageSquare, color: 'from-red-500/20' },
  { id: 6, title: 'Company Tracks', desc: 'TCS, Infosys, Amazon Prep', icon: Briefcase, color: 'from-cyan-500/20' },
  { id: 7, title: 'Soft Skills', desc: 'HR & Communication Skills', icon: Award, color: 'from-pink-500/20' },
  { id: 8, title: 'Past Papers', desc: 'Previous Year Question Bank', icon: BookOpen, color: 'from-orange-500/20' },
  { id: 9, title: 'GATE Prep Hub', desc: 'Official GATE CS/IT Resources', icon: Globe, color: 'from-indigo-500/20' },
];

const gateSubjects = [
  { id: 'g1', title: 'General Aptitude', icon: Calculator, color: 'from-amber-400/10', desc: 'Quantitative & Logical Reasoning Prep' },
  { id: 'g2', title: 'Engineering Mathematics', icon: Divide, color: 'from-blue-400/10', desc: 'Math Fundamentals for GATE' },
  { id: 'g3', title: 'C Programming', icon: Code, color: 'from-green-400/10', desc: 'Programming Basics & Concepts' },
  { id: 'g4', title: 'Data Structures', icon: GitBranch, color: 'from-purple-400/10', desc: 'Arrays, Trees, Graphs & More' },
  { id: 'g5', title: 'Algorithms', icon: Sigma, color: 'from-red-400/10', desc: 'Sorting, Searching, Dynamic Programming' },
  { id: 'g6', title: 'Operating System', icon: Cpu, color: 'from-cyan-400/10', desc: 'Process, Memory, File Systems' },
  { id: 'g7', title: 'DBMS', icon: Database, color: 'from-emerald-400/10', desc: 'SQL, Normalization, Transactions' },
  { id: 'g8', title: 'Computer Networks', icon: Network, color: 'from-indigo-400/10', desc: 'TCP/IP, OSI, Routing Protocols' },
  { id: 'g9', title: 'Digital Logic', icon: Binary, color: 'from-pink-400/10', desc: 'Boolean Algebra, Circuits' },
  { id: 'g10', title: 'COA', icon: Layers, color: 'from-orange-400/10', desc: 'Computer Organization & Architecture' },
  { id: 'g11', title: 'TOC', icon: FileText, color: 'from-violet-400/10', desc: 'Theory of Computation' },
  { id: 'g12', title: 'Compiler Design', icon: Terminal, color: 'from-rose-400/10', desc: 'Lexical Analysis, Parsing' },
];

export default function App() {
  // --- States ---
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('auth'); 
  const [authMode, setAuthMode] = useState('login');
  const [userRole, setUserRole] = useState('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFolderId, setActiveFolderId] = useState(null); 
  const [selectedSubCategory, setSelectedSubCategory] = useState(null); 
  const [isAdmin, setIsAdmin] = useState(false);
  const [materials, setMaterials] = useState([]);

  const [newAdminUsername, setNewAdminUsername] = useState('');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    fullName: '', fatherName: '', rollNo: '', regNo: '', 
    mobile: '', collegeEmail: '', dob: '', address: ''
  });

  const [uploadData, setUploadData] = useState({
    category: 'Placement',
    subCategory: 'Aptitude Master',
    title: '',
    contentUrl: '',
    description: ''
  });

  const menuRef = useRef(null);

// Authentication suru kara
useEffect(() => {
  const initAuth = async () => {
    try {
      await signInAnonymously(auth);
    } catch (err) {
      console.error("Firebase auth error:", err);
    }
  };

  initAuth();

  const unsubscribe = onAuthStateChanged(auth, (user) => {
    setCurrentUser(user);
  });

  return () => unsubscribe();
}, []);

  // Data database madhun aanne
  useEffect(() => {
    if (!currentUser) return;
    const materialsRef = collection(db, 'artifacts', appId, 'public', 'data', 'materials');
    const unsubscribe = onSnapshot(materialsRef, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMaterials(data);
    }, (err) => console.error("Firestore error:", err));
    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef]);

  // --- Handlers ---
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!auth.currentUser) {
      try { await signInAnonymously(auth); } catch (err) {
        setError("Auth error. Please try again.");
        setIsLoading(false); return;
      }
    }

    const userKey = username.trim().toLowerCase();
    if (!userKey) {
        setError("Username cannot be empty.");
        setIsLoading(false); return;
    }
    
    const accountRef = doc(db, 'artifacts', appId, 'public', 'data', 'accounts', userKey);
    
    try {
      const accountSnap = await getDoc(accountRef);
      
      if (authMode === 'signup') {
        if (accountSnap.exists()) {
          setError("Username already taken. Please login.");
          setIsLoading(false); return;
        }

        if (userRole === 'admin') {
          const accountsCol = collection(db, 'artifacts', appId, 'public', 'data', 'accounts');
          const allAccs = await getDocs(accountsCol);
          const adminExists = allAccs.docs.some(doc => doc.data()?.isAdmin === true);

          if (adminExists) {
            setError("An Admin is already registered. Contact existing admin for access.");
            setIsLoading(false); return;
          }
        }

        await setDoc(accountRef, { 
          username: userKey, 
          password: password, 
          uid: auth.currentUser.uid,
          isAdmin: userRole === 'admin',
          createdAt: new Date().toISOString()
        });
        
        setIsAdmin(userRole === 'admin');
        setView('profileSetup');
      } else {
        if (!accountSnap.exists()) {
          setError("Account not found. Please Signup.");
          setIsLoading(false); return;
        }
        if (accountSnap.data().password !== password) {
          setError("Incorrect password!");
          setIsLoading(false); return;
        }
        
        const accData = accountSnap.data();
        if (userRole === 'admin' && !accData.isAdmin) {
          setError("This account does not have Admin privileges.");
          setIsLoading(false); return;
        }

        setIsAdmin(accData.isAdmin || false);
        const profileRef = doc(db, 'artifacts', appId, 'public', 'data', 'profiles', userKey);
        const pSnap = await getDoc(profileRef);
        
        if (pSnap.exists()) {
          setProfileData(pSnap.data());
          setView('dashboard');
        } else {
          setView('profileSetup');
        }
      }
    } catch (err) { 
      setError("Database Error. Check your connection."); 
    } finally { setIsLoading(false); }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const userKey = username.trim().toLowerCase();
    try {
      const profileRef = doc(db, 'artifacts', appId, 'public', 'data', 'profiles', userKey);
      await setDoc(profileRef, { ...profileData, username: userKey, updatedAt: new Date().toISOString() });
      setView('dashboard');
    } catch (err) { setError("Unable to save profile."); } finally { setIsLoading(false); }
  };

  const handleAdminUpload = async (e) => {
    e.preventDefault();
    if (!auth.currentUser || !isAdmin) return;
    setIsLoading(true);
    try {
      const uploadRef = collection(db, 'artifacts', appId, 'public', 'data', 'materials');
      await addDoc(uploadRef, { ...uploadData, uploadedBy: username, timestamp: new Date().toISOString() });
      setUploadData({ ...uploadData, title: '', contentUrl: '', description: '' });
      alert("Material uploaded successfully!");
    } catch (err) { setError("Upload failed."); } finally { setIsLoading(false); }
  };

  const handlePromoteAdmin = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    setIsLoading(true);
    const targetUser = newAdminUsername.trim().toLowerCase();
    const targetRef = doc(db, 'artifacts', appId, 'public', 'data', 'accounts', targetUser);
    
    try {
      const snap = await getDoc(targetRef);
      if (!snap.exists()) {
        alert("Account not found.");
      } else {
        await setDoc(targetRef, { ...snap.data(), isAdmin: true }, { merge: true });
        alert(`Congratulations! ${targetUser} is now an Admin.`);
        setNewAdminUsername('');
      }
    } catch (err) {
      alert("Promotion failed.");
    } finally { setIsLoading(false); }
  };

  const logout = () => {
    setMenuOpen(false); setUsername(''); setPassword(''); setView('auth');
    setActiveFolderId(null); setSelectedSubCategory(null); setIsAdmin(false);
  };

  const getFilteredMaterials = () => {
    if (!selectedSubCategory) return [];
    return materials.filter(m => m.subCategory === selectedSubCategory);
  };

  const profileFields = [
    {label:'Full Name', name:'fullName', type:'text'},
    {label:"Father's Name", name:'fatherName', type:'text'},
    ...(!isAdmin ? [
      {label:'College Roll Number', name:'rollNo', type:'text'},
      {label:'College Registration Number', name:'regNo', type:'text'}
    ] : []),
    {label:'Mobile Number', name:'mobile', type:'tel'},
    {label:'College Email ID', name:'collegeEmail', type:'email'},
    {label:'Date of Birth', name:'dob', type:'date'}
  ];

  return (
    <div className="min-h-screen bg-[#070708] flex items-center justify-center p-4 md:p-8 font-sans text-zinc-300 overflow-x-hidden selection:bg-red-500/30">
      
      {/* 1. AUTHENTICATION VIEW */}
      {view === 'auth' && (
        <div className="max-w-5xl w-full bg-[#0f0f11] rounded-3xl shadow-[0_20px_60px_rgba(220,38,38,0.2)] border border-white/5 overflow-hidden flex flex-col md:flex-row min-h-[700px] animate-in fade-in zoom-in duration-500">
          
          <div className="hidden md:flex md:w-5/12 bg-red-800 p-12 flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-30 animate-pulse"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-1 shadow-xl transform hover:scale-105 transition-all"><img src="logo.jpg" alt="GLB" className="w-full h-full object-contain" onError={e=>e.target.src="https://ui-avatars.com/api/?name=GLB&background=ffffff&color=991b1b&bold=true"}/></div>
                <div className="flex flex-col"><span className="text-white text-2xl font-black tracking-tighter">GL BAJAJ</span><span className="text-amber-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Placement Cell</span></div>
              </div>
              {/* Motivational Text in English as requested */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
                   <Rocket size={14} className="text-amber-400 animate-bounce" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-white">Career Launchpad</span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-black text-white leading-none uppercase tracking-tighter">Fly <span className="text-amber-400 italic">High.</span><br/>Fuel your <span className="text-amber-400 underline decoration-white/20 underline-offset-8">Success.</span></h1>
                <p className="text-red-100/70 text-sm leading-relaxed max-w-[250px] font-medium">The future belongs to those who prepare for it today. Start your journey now.</p>
              </div>
            </div>
            <div className="relative z-10 flex items-center gap-2 text-[10px] text-red-200 uppercase tracking-widest font-black">
               <Trophy size={14} className="text-amber-400" /> Aim for the Stars
            </div>
          </div>

          <div className="flex-1 p-8 md:p-16 flex flex-col bg-[#0f0f11] justify-center">
            {/* ROLE SELECTOR */}
            <div className="mb-8">
               <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 block mb-4 ml-1">Identity Role</label>
               <div className="grid grid-cols-2 gap-3 max-w-[320px]">
                  <button onClick={() => {setUserRole('student'); setError(null);}} className={`flex items-center justify-center gap-2 py-3 rounded-2xl border transition-all font-bold text-xs ${userRole === 'student' ? 'bg-red-900/20 border-red-500 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.15)]' : 'bg-[#16161a] border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}>
                    <User size={14}/> STUDENT
                  </button>
                  <button onClick={() => {setUserRole('admin'); setError(null);}} className={`flex items-center justify-center gap-2 py-3 rounded-2xl border transition-all font-bold text-xs ${userRole === 'admin' ? 'bg-amber-900/20 border-amber-500 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : 'bg-[#16161a] border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}>
                    <ShieldCheck size={14}/> ADMIN
                  </button>
               </div>
            </div>

            <div className="mb-10 text-left">
              <div className="inline-flex bg-[#16161a] p-1.5 rounded-2xl border border-zinc-800 mb-8 w-full max-w-[320px]">
                <button onClick={() => { setAuthMode('login'); setError(null); }} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${authMode === 'login' ? 'bg-red-700 text-white shadow-xl' : 'text-zinc-500 hover:text-zinc-400'}`}><LogIn size={16} /> Login</button>
                <button onClick={() => { setAuthMode('signup'); setError(null); }} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${authMode === 'signup' ? 'bg-red-700 text-white shadow-xl' : 'text-zinc-500 hover:text-zinc-400'}`}><UserPlus size={16} /> Signup</button>
              </div>
              <h2 className="text-3xl font-black text-white mb-2 tracking-tight transition-all">
                {userRole === 'admin' ? "Admin Portal" : (authMode === 'login' ? "Welcome Back" : "Register Profile")}
              </h2>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Official GLB Placement Engine</p>
            </div>

            {error && <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs font-bold animate-shake transition-all"><AlertCircle size={18} /> {error}</div>}
            
            <form onSubmit={handleAuthSubmit} className="space-y-6">
              <input type="text" required placeholder="Username / College ID" className="w-full px-5 py-4 bg-[#16161a] border border-zinc-800 rounded-2xl text-white outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all" value={username} onChange={e=>setUsername(e.target.value)} />
              <input type={showPassword?"text":"password"} required placeholder="Password" className="w-full px-5 py-4 bg-[#16161a] border border-zinc-800 rounded-2xl text-white outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all" value={password} onChange={e=>setPassword(e.target.value)} />
              <button type="submit" disabled={isLoading} className={`w-full py-4 text-white font-black rounded-2xl shadow-xl transition-all uppercase text-xs tracking-widest ${userRole === 'admin' ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-900/10' : 'bg-red-700 hover:bg-red-600 shadow-red-900/10'}`}>
                {isLoading ? "Verifying..." : (userRole === 'admin' ? 'Access Admin Console' : 'Open Dashboard')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. PROFILE SETUP VIEW */}
      {view === 'profileSetup' && (
        <div className="max-w-4xl w-full bg-[#0f0f11] rounded-3xl shadow-2xl border border-white/5 overflow-hidden animate-in slide-in-from-bottom-8 duration-700">
          <div className={`${isAdmin ? 'bg-amber-600' : 'bg-red-800'} p-8 flex items-center justify-between transition-colors`}>
            <div className="flex items-center gap-4 text-white relative z-10">
              <button onClick={() => setView('auth')} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all border border-white/10"><ChevronLeft size={20} className="text-white" /></button>
              <div><h2 className="text-2xl font-bold tracking-tight uppercase">Setup Profile</h2><p className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-black mt-1">{isAdmin ? 'Administrator' : 'Student'} Hub Registration</p></div>
            </div>
            {isAdmin && <button onClick={() => setView('dashboard')} className="group flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all border border-white/10 font-black text-[10px] text-white uppercase tracking-widest">Skip Setup <FastForward size={14} className="group-hover:translate-x-1 transition-transform" /></button>}
          </div>
          <form onSubmit={handleProfileSubmit} className="p-10 space-y-8 bg-[#0f0f11]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profileFields.map(f=>(
                <div key={f.name} className="space-y-1.5"><label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block ml-1">{f.label}</label>
                <input name={f.name} required type={f.type} className="w-full px-4 py-3 bg-[#16161a] border border-zinc-800 rounded-xl text-white focus:border-red-600 outline-none transition-all" value={profileData[f.name] || ''} onChange={e=>setProfileData({...profileData, [e.target.name]: e.target.value})} /></div>
              ))}
              <div className="md:col-span-2"><label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block ml-1">Current Residential Address</label>
              <textarea name="address" required rows="2" className="w-full px-4 py-3 bg-[#16161a] border border-zinc-800 rounded-xl text-white focus:border-red-600 outline-none resize-none transition-all" value={profileData.address || ''} onChange={e=>setProfileData({...profileData, address: e.target.value})} /></div>
            </div>
            <button type="submit" disabled={isLoading} className={`w-full py-4 text-white font-black rounded-xl shadow-lg transition-all ${isAdmin ? 'bg-amber-600 hover:bg-amber-500' : 'bg-red-700 hover:bg-red-600'}`}>Verify & Save Records</button>
          </form>
        </div>
      )}

      {/* 3. MAIN DASHBOARD VIEW */}
      {(view === 'dashboard' || view === 'admin') && (
        <div className="w-full max-w-7xl mx-auto flex flex-col h-full animate-in fade-in duration-700 px-4 md:px-0">
          <header className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setView('dashboard'); setActiveFolderId(null); setSelectedSubCategory(null); }}>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-lg"><img src="logo.jpg" alt="GLB" className="w-full h-full object-contain" /></div>
              <div className="flex flex-col"><h2 className="text-xl font-black text-white leading-none tracking-tighter uppercase">GLB PORTAL</h2><span className="text-amber-400 text-[10px] font-bold tracking-widest uppercase mt-1">{isAdmin ? 'ADMIN CONSOLE' : 'PLACEMENT HUB'}</span></div>
            </div>

            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenuOpen(!menuOpen)} className={`w-10 h-10 rounded-full border border-white/5 flex items-center justify-center transition-all text-zinc-400 hover:text-white shadow-lg ${isAdmin ? 'bg-amber-500/10 border-amber-500/50' : 'bg-[#16161a]'}`}><MoreVertical size={20} /></button>
              {menuOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-[#1a1a1e] border border-white/10 rounded-2xl shadow-2xl p-2 z-[100] animate-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-white/5 flex items-center gap-3 mb-2 bg-white/[0.02] rounded-t-xl">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold border border-white/10 ${isAdmin ? 'bg-amber-600' : 'bg-red-800'}`}>{isAdmin ? 'A' : (profileData.fullName?.charAt(0) || 'G')}</div>
                    <div className="flex flex-col overflow-hidden"><span className="text-white font-bold truncate text-sm">{isAdmin ? (profileData.fullName || 'Administrator') : (profileData.fullName || 'GLB Student')}</span><span className="text-zinc-500 text-[9px] truncate tracking-tight">{isAdmin ? 'Root Access Enabled' : profileData.collegeEmail}</span></div>
                  </div>
                  <div className="space-y-1 mt-1 text-left">
                    {isAdmin && <button onClick={() => { setView('admin'); setMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-amber-500/10 text-xs font-bold transition-all text-amber-500"><ShieldCheck size={16} /> Admin Panel</button>}
                    <button onClick={() => { setView('profileSetup'); setMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-xs font-semibold transition-all text-zinc-300 hover:text-white"><UserCircle size={16} /> Edit Profile</button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-xs font-semibold transition-all text-zinc-300 hover:text-white"><BookOpen size={16} /> My Courses</button>
                    <div className="h-px bg-white/5 my-2 mx-2"></div>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-500/10 text-xs font-bold transition-all text-red-500" onClick={logout}><LogOut size={16} /> Sign Out</button>
                  </div>
                </div>
              )}
            </div>
          </header>

          <main className="min-h-[60vh]">
            {view === 'admin' ? (
              <div className="animate-in fade-in duration-500 pb-20 space-y-10">
                <div className="flex items-center justify-between"><div className="flex items-center gap-3"><ShieldCheck className="w-8 h-8 text-amber-500" /><h1 className="text-4xl font-black text-white tracking-tight uppercase">Admin Console</h1></div><button onClick={() => setView('dashboard')} className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold border border-white/10 transition-all uppercase tracking-widest"><ChevronLeft size={16} /> Back to Hub</button></div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-[#0f0f11] border border-white/5 rounded-3xl p-8 shadow-2xl">
                    <h3 className="font-bold text-amber-400 mb-6 flex items-center gap-2 uppercase tracking-widest text-xs"><UploadCloud size={18}/> Publish Resource</h3>
                    <form onSubmit={handleAdminUpload} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <select className="w-full px-4 py-3 bg-[#16161a] border border-zinc-800 rounded-xl text-white outline-none" value={uploadData.category} onChange={(e) => setUploadData({ ...uploadData, category: e.target.value })}><option value="Placement">Placement Hub</option><option value="GATE">GATE Prep</option></select>
                        <select className="w-full px-4 py-3 bg-[#16161a] border border-zinc-800 rounded-xl text-white outline-none" value={uploadData.subCategory} onChange={(e) => setUploadData({ ...uploadData, subCategory: e.target.value })}>{uploadData.category === 'Placement' ? placementFolders.map(f => <option key={f.id} value={f.title}>{f.title}</option>) : gateSubjects.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}</select>
                      </div>
                      <input type="text" required placeholder="Material Title" className="w-full px-4 py-3 bg-[#16161a] border border-zinc-800 rounded-xl text-white outline-none" value={uploadData.title} onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })} />
                      <input type="text" required placeholder="Resource URL (Google Drive / Link)" className="w-full px-4 py-3 bg-[#16161a] border border-zinc-800 rounded-xl text-white outline-none" value={uploadData.contentUrl} onChange={(e) => setUploadData({ ...uploadData, contentUrl: e.target.value })} />
                      <button type="submit" disabled={isLoading} className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-white font-black rounded-2xl flex items-center justify-center gap-2 tracking-widest uppercase text-xs">Verify & Publish</button>
                    </form>
                  </div>
                  <div className="bg-[#0f0f11] border border-white/5 rounded-3xl p-8 shadow-2xl flex flex-col justify-center">
                    <h3 className="font-bold text-red-400 mb-2 flex items-center gap-2 uppercase tracking-widest text-xs"><UserCheck size={18}/> Authorize New Admin</h3>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6">User ID ko Admin powers assign karein.</p>
                    <form onSubmit={handlePromoteAdmin} className="space-y-4">
                      <div className="relative"><Users className="absolute left-4 top-3.5 h-5 w-5 text-zinc-600" /><input type="text" required placeholder="Target Username" className="w-full pl-12 pr-4 py-3.5 bg-[#16161a] border border-zinc-800 rounded-2xl text-white outline-none focus:border-red-500 transition-all placeholder:text-zinc-700" value={newAdminUsername} onChange={e=>setNewAdminUsername(e.target.value)} /></div>
                      <button type="submit" disabled={isLoading} className="w-full py-4 bg-red-800 hover:bg-red-700 text-white font-black rounded-2xl flex items-center justify-center gap-2 text-xs tracking-widest uppercase shadow-lg shadow-red-900/20 transition-all">Elevate Permissions</button>
                    </form>
                  </div>
                </div>
              </div>
            ) : selectedSubCategory ? (
              <div className="animate-in slide-in-from-right-8 duration-500 pb-20">
                <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setSelectedSubCategory(null)} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all"><ChevronLeft size={20}/></button>
                  <div><h2 className="text-3xl font-black text-white uppercase tracking-tighter">{selectedSubCategory}</h2><p className="text-zinc-500 text-sm">Downloadable library content.</p></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getFilteredMaterials().length > 0 ? getFilteredMaterials().map((item) => (
                    <div key={item.id} className="bg-[#121214] border border-white/5 rounded-3xl p-6 hover:border-red-500/30 transition-all group shadow-xl">
                      <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center mb-4 transition-colors group-hover:bg-red-500/20"><FileText className="text-red-500 w-6 h-6" /></div>
                      <h4 className="text-lg font-bold text-white mb-2 leading-tight">{item.title}</h4>
                      <p className="text-zinc-500 text-sm mb-6 line-clamp-2 h-10">{item.description || 'Verified Study Resource'}</p>
                      <a href={item.contentUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 border border-white/5 rounded-xl text-xs font-bold text-white hover:bg-red-700 transition-all uppercase tracking-tighter"><Download size={14} /> Open Link</a>
                    </div>
                  )) : <div className="col-span-full py-20 text-center bg-[#0f0f11] rounded-3xl border border-dashed border-white/10"><HelpCircle className="mx-auto mb-4 text-zinc-800" size={40}/><p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">Resource Empty</p></div>}
                </div>
              </div>
            ) : (
              <>
                <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
                  <div><h1 className="text-4xl font-black text-white mb-2 tracking-tight uppercase leading-none">{activeFolderId ? "GATE Preparation" : `Hello, ${isAdmin ? 'Admin' : (profileData.fullName?.split(' ')[0] || 'GLBian')} 👋`}</h1><p className="text-zinc-500 max-w-xl text-sm font-medium mt-2">{activeFolderId ? "Curated GATE resources for CS/IT." : "Secure placement preparation ecosystem."}</p></div>
                  {activeFolderId && <button onClick={() => setActiveFolderId(null)} className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold border border-white/10 transition-all uppercase tracking-widest"><ChevronLeft size={16} /> Back to Hub</button>}
                </div>
                {!activeFolderId ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20 animate-in fade-in duration-500">
                    {placementFolders.map((folder) => (
                      <div key={folder.id} onClick={() => folder.id === 9 ? setActiveFolderId(9) : setSelectedSubCategory(folder.title)} className="group relative bg-[#0f0f11] border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-start transition-all hover:border-red-500/30 hover:shadow-[0_20px_40px_rgba(220,38,38,0.1)] hover:-translate-y-2 cursor-pointer overflow-hidden shadow-2xl active:scale-95">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${folder.color} rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                        <div className="w-14 h-14 rounded-2xl bg-[#16161a] border border-white/5 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300"><folder.icon className="w-7 h-7 text-red-600 group-hover:text-red-500" /></div>
                        <h3 className="text-xl font-bold text-white mb-2 tracking-tight uppercase leading-none">{folder.title}</h3>
                        <p className="text-zinc-500 text-sm h-10 line-clamp-2 mt-2">{folder.desc}</p>
                        <div className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 group-hover:text-amber-400 transition-colors">Access Hub <ArrowRight size={14} /></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20 animate-in fade-in duration-500">
                    {gateSubjects.map((subject) => (
                      <div key={subject.id} onClick={() => setSelectedSubCategory(subject.title)} className="group relative bg-[#0f0f11] border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-start transition-all hover:border-red-500/30 hover:shadow-[0_20px_40px_rgba(220,38,38,0.1)] hover:-translate-y-2 cursor-pointer overflow-hidden shadow-2xl active:scale-95">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${subject.color} rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                        <div className="w-14 h-14 rounded-2xl bg-[#16161a] border border-white/5 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300"><subject.icon className="w-7 h-7 text-red-600 group-hover:text-red-500" /></div>
                        <h3 className="text-xl font-bold text-white mb-2 tracking-tight uppercase leading-none">{subject.title}</h3>
                        <p className="text-zinc-500 text-sm h-10 line-clamp-2 mt-2">{subject.desc}</p>
                        <div className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 group-hover:text-amber-400 transition-colors">Access Hub <ArrowRight size={14} /></div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      )}
    </div>
  );
}
