import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { useAuth } from '../context/AuthContext';
import { Sparkles, X, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import {
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    GoogleAuthProvider
} from 'firebase/auth';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [formData, setFormData] = useState({ email: '', password: '', name: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const { login } = useAuth();

    // Ensure account selection is always prompted
    useEffect(() => {
        googleProvider.setCustomParameters({
            prompt: 'select_account'
        });
    }, []);

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError('');
        try {
            // Official Firebase Google Popup implementation
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            // Extract the ID Token (this is the JWT needed for backend)
            const idToken = await user.getIdToken();

            console.log("Frontend: Successfully obtained ID Token. Length:", idToken.length);
            // Verify it looks like a JWT (header.payload.signature)
            if (idToken.split('.').length !== 3) {
                throw new Error("Invalid Token Format: Not a JWT");
            }

            // Send to Backend for verification
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/google`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Backend verification failed');
            }

            const backendUser = await response.json();
            console.log("Frontend: Backend verification successful for:", backendUser.email);
            login(backendUser);

            setSuccess(true);
            setTimeout(() => {
                onClose();
                setSuccess(false);
                setLoading(false);
            }, 1500);

        } catch (err: any) {
            console.error("Google Auth Error Details:", err);

            // Precise Error Handling as requested
            if (err.code === 'auth/popup-blocked') {
                setError('Popup blocked by browser. Please enable popups for this site.');
            } else if (err.code === 'auth/popup-closed-by-user') {
                setError('Login cancelled. Please try again.');
            } else if (err.code === 'auth/cancelled-popup-request') {
                // Ignore multiple clicks
            } else if (err.code === 'auth/internal-error') {
                setError('Internal Firebase error. Check your network.');
            } else if (err.code === 'auth/operation-not-allowed') {
                setError('Google Sign-in is not enabled in Firebase Console.');
            } else {
                setError(`Google Error: ${err.message}`);
            }
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let userCredential;
            if (mode === 'login') {
                userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
            } else {
                userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            }

            const user = userCredential.user;
            const token = await user.getIdToken();

            login({
                _id: user.uid,
                name: formData.name || user.email?.split('@')[0] || 'User',
                email: user.email || '',
                role: 'user',
                token: token
            });

            setSuccess(true);
            setTimeout(() => {
                onClose();
                setSuccess(false);
                setLoading(false);
            }, 1000);
        } catch (err: any) {
            setError(err.message.includes('auth/user-not-found') ? 'Account not found.' :
                err.message.includes('auth/wrong-password') ? 'Incorrect password.' :
                    err.message.includes('auth/email-already-in-use') ? 'Email already registered.' :
                        'Authentication failed. Please check your details.');
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[90vw] md:max-w-[850px] p-0 overflow-hidden border-none bg-transparent shadow-none outline-none">
                <div className="flex flex-col md:flex-row min-h-[550px] md:h-[620px] bg-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden relative border border-gold/5">

                    {/* Left Pane (Branding) */}
                    <div className="hidden md:flex w-[40%] bg-[#FAF7F2] p-12 flex-col justify-between relative overflow-hidden shrink-0">
                        <div className="z-10">
                            <div className="mb-12">
                                <img 
                                    src="/images/logo.png" 
                                    alt="Soni Brothers Logo" 
                                    className="h-20 w-auto object-contain"
                                />
                            </div>
                            <h3 className="font-serif text-[40px] text-charcoal leading-tight mb-4 tracking-tight">
                                Pure <br /><span className="text-gold italic font-medium">Elegance</span>
                            </h3>
                            <p className="text-warm-gray text-[13px] leading-relaxed max-w-[200px] font-medium opacity-80">
                                Join the world of Soni Brothers. Exclusive jewelry, timeless craft.
                            </p>
                        </div>

                        <div className="absolute -top-20 -left-20 w-[300px] h-[300px] bg-gold/[0.04] rounded-full blur-[100px]" />
                    </div>

                    {/* Right Pane (Form) */}
                    <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative bg-white">
                        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center bg-charcoal/[0.03] text-charcoal/40 hover:bg-gold/10 hover:text-gold transition-all duration-300 z-20">
                            <X className="w-5 h-5" />
                        </button>

                        <div className="w-full max-w-[340px] mx-auto space-y-8">
                            {success ? (
                                <div className="flex flex-col items-center justify-center space-y-6 py-10 animate-in zoom-in duration-500">
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 border border-green-100 shadow-sm">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <div className="text-center space-y-2">
                                        <h2 className="text-2xl font-serif text-charcoal">Login Successful!</h2>
                                        <p className="text-warm-gray text-sm">Welcome to Soni Brothers boutique.</p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-2 text-center md:text-left">
                                        <h2 className="text-2xl md:text-3xl font-serif text-charcoal tracking-tight">
                                            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                                        </h2>
                                        <p className="text-warm-gray text-[14px] opacity-70">
                                            {mode === 'login' ? 'Login to your boutique account' : 'Join our luxury community'}
                                        </p>
                                    </div>

                                    {error ? (
                                        <div className="p-4 bg-red-50/50 border border-red-100 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-1">
                                            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                            <p className="text-[12px] text-red-600 font-medium leading-normal">{error}</p>
                                        </div>
                                    ) : null}

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        {mode === 'register' && (
                                            <input
                                                type="text"
                                                placeholder="Full Name"
                                                className="w-full h-14 px-5 rounded-xl bg-charcoal/[0.03] border border-transparent focus:border-gold/30 focus:bg-white outline-none transition-all text-sm font-medium"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                disabled={loading}
                                                required
                                            />
                                        )}
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray opacity-40" />
                                            <input
                                                type="email"
                                                placeholder="Email Address"
                                                className="w-full h-14 pl-12 pr-5 rounded-xl bg-charcoal/[0.03] border border-transparent focus:border-gold/30 focus:bg-white outline-none transition-all text-sm font-medium"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                disabled={loading}
                                                required
                                            />
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray opacity-40" />
                                            <input
                                                type="password"
                                                placeholder="Password"
                                                className="w-full h-14 pl-12 pr-5 rounded-xl bg-charcoal/[0.03] border border-transparent focus:border-gold/30 focus:bg-white outline-none transition-all text-sm font-medium"
                                                value={formData.password}
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                disabled={loading}
                                                required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-14 bg-charcoal text-white rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-all shadow-lg hover:shadow-charcoal/20 disabled:opacity-50 flex items-center justify-center"
                                        >
                                            {loading && mode !== 'login' ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Register')}
                                        </button>
                                    </form>

                                    <div className="relative flex items-center gap-4 py-2">
                                        <div className="flex-1 h-[1px] bg-charcoal/10" />
                                        <span className="text-[10px] font-bold text-warm-gray uppercase tracking-widest opacity-40">OR</span>
                                        <div className="flex-1 h-[1px] bg-charcoal/10" />
                                    </div>

                                    <button
                                        onClick={handleGoogleLogin}
                                        disabled={loading}
                                        className="w-full h-14 bg-white border border-charcoal/10 rounded-xl flex items-center justify-center gap-3 hover:bg-charcoal/[0.02] transition-all group disabled:opacity-50"
                                    >
                                        {loading ? (
                                            <div className="w-5 h-5 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                                        ) : (
                                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                            </svg>
                                        )}
                                        <span className="text-[11px] font-bold text-charcoal uppercase tracking-wider">
                                            {loading ? 'Authenticating...' : 'Continue with Google'}
                                        </span>
                                    </button>

                                    <p className="text-center text-[11px] text-warm-gray">
                                        {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                                        <button
                                            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                                            className="text-gold font-bold hover:underline"
                                        >
                                            {mode === 'login' ? 'Register Now' : 'Sign In'}
                                        </button>
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
