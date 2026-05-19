import React, { useState } from 'react';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Loader2, AlertCircle, Mail, Lock, User, ArrowLeft, CheckCircle2 } from 'lucide-react';

type AuthMode = 'login' | 'register' | 'forgot-password' | 'reset-sent';

const logSecurityEvent = async (event: string, type: 'success' | 'warning' | 'danger', target: string) => {
  try {
    await addDoc(collection(db, 'security_logs'), {
      event,
      type,
      target,
      timestamp: new Date().toISOString(),
      ip: 'Cloud Terminal' // Mock IP
    });
  } catch (e) {
    console.error("Failed to log security event:", e);
  }
};

export default function AuthPages() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  const handleAuthSuccess = async (user: any, isNewUser = false) => {
    // Check if user document exists
    const userDocRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists() || isNewUser) {
      const isAdminLogin = user.email === 'admin@industryx.com' || user.email === 'abdulsamichandio123@gmail.com';
      let role = isAdminLogin ? 'admin' : 'operator';
      let permissions: string[] = [];

      // Check for invite
      if (user.email) {
        try {
          const inviteDoc = await getDoc(doc(db, 'invites', user.email.toLowerCase()));
          if (inviteDoc.exists()) {
            const inviteData = inviteDoc.data();
            role = inviteData.role || role;
            permissions = inviteData.permissions || permissions;
          }
        } catch (e) {
          console.error("Failed to check invites:", e);
        }
      }

      await setDoc(userDocRef, {
        userId: user.uid,
        email: user.email,
        displayName: user.displayName || displayName || 'Unknown Operator',
        role: role,
        permissions: permissions,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }, { merge: true });
      await logSecurityEvent('New operator initialized', 'success', user.email);
    } else {
      // Automatically promote existing abdulsamichandio123@gmail.com to admin
      if (user.email === 'abdulsamichandio123@gmail.com' && userDoc.data()?.role !== 'admin') {
         await setDoc(userDocRef, { role: 'admin', updatedAt: new Date().toISOString() }, { merge: true });
      }
      await logSecurityEvent('Authorized identity login', 'success', user.email);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await handleAuthSuccess(result.user);
    } catch (err: any) {
      setError(err.message || 'Google Sign-In failed');
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === 'login') {
        const result = await signInWithEmailAndPassword(auth, email, password);
        await handleAuthSuccess(result.user);
      } else if (mode === 'register') {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        if (displayName) {
          await updateProfile(result.user, { displayName });
        }
        await handleAuthSuccess(result.user, true);
      } else if (mode === 'forgot-password') {
        await sendPasswordResetEmail(auth, email);
        setMode('reset-sent');
        setLoading(false);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      setLoading(false);
    }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />

      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30 mb-4 transform -rotate-3">
            <Shield size={32} />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {mode === 'login' ? 'Node Login' : mode === 'register' ? 'Node Registration' : mode === 'forgot-password' ? 'Reset Security' : 'Email Sent'}
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium text-center">
            {mode === 'reset-sent' ? 'Check your inbox for further instructions.' : 'Industry 4.0 Secure Access Manager'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold leading-tight overflow-hidden"
            >
              <AlertCircle size={18} className="shrink-0" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {mode === 'reset-sent' ? (
          <div className="text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
              <CheckCircle2 size={40} />
            </div>
            <p className="text-slate-600 font-medium mb-8">
              A recovery link has been dispatched to <b>{email}</b>. Please follow the instructions to secure your access.
            </p>
            <button 
              onClick={() => switchMode('login')}
              className="w-full py-4 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={18} />
              Return to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleEmailAuth} className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Terminal</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@industryx.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                />
              </div>
            </div>

            {mode !== 'forgot-password' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Access Key</label>
                  {mode === 'login' && (
                    <button 
                      type="button"
                      onClick={() => switchMode('forgot-password')}
                      className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-700"
                    >
                      Recovery Link?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                  />
                </div>
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center mt-4"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                mode === 'login' ? 'Authorize Access' : mode === 'register' ? 'Initialize Operator' : 'Send Recovery Protocol'
              )}
            </button>

            {mode === 'login' ? (
              <p className="text-center text-sm font-medium text-slate-500 pt-2">
                New operator?{' '}
                <button 
                  type="button"
                  onClick={() => switchMode('register')}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Register Endpoint
                </button>
              </p>
            ) : (mode === 'register' || mode === 'forgot-password') && (
              <p className="text-center text-sm font-medium text-slate-500 pt-2">
                Already registered?{' '}
                <button 
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Authorize Identity
                </button>
              </p>
            )}

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-black">
                <span className="bg-white px-4 text-slate-400">OR SSO Access</span>
              </div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 px-4 py-4 border-2 border-slate-100 rounded-2xl bg-white hover:bg-slate-50 hover:border-blue-100 transition-all font-bold text-slate-700 active:scale-[0.98] disabled:opacity-50"
            >
              <img src="https://www.gstatic.com/firebase/anonymous-scan/google.svg" alt="Google" className="w-5 h-5" />
              Continue with Google
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-relaxed">
            Protected by Enterprise-Grade <br/> Industrial Security Protocols
          </p>
        </div>
      </motion.div>
    </div>
  );
}
