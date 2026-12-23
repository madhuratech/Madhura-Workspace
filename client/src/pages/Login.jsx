import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Eye, EyeOff, KeyRound, CheckCircle2, AlertCircle, X, Loader2, Clock, Snowflake, Sparkles, Sun, Moon } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import { ThemeContext } from '../context/ThemeContext';
import SnowfallCanvas from '../components/winter/SnowfallCanvas';
import SnowCap from '../components/winter/SnowCap';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [sessionExpiredNotice, setSessionExpiredNotice] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('expired') === 'true';
    } catch {
      return false;
    }
  });
  
  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');

  const { login } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const { theme, toggleTheme, winterMode, isWinterSeason, toggleWinterMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const isNewYearWindow = (() => {
    const now = new Date();
    return now.getMonth() === 0 && now.getDate() <= 15;
  })();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();
    const success = await login(cleanEmail, password);
    if (success) {
      showToast('Login Successful! Welcome back.', 'success');
      navigate('/');
    } else {
      showToast('Invalid email or password', 'error');
      setError('Invalid email or password');
    }
  };

  const handleOpenForgot = () => {
    setForgotEmail(email || '');
    setForgotError('');
    setForgotSuccess(false);
    setForgotMessage('');
    setShowForgotModal(true);
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setForgotError('Please enter your email address');
      return;
    }
    setForgotLoading(true);
    setForgotError('');
    try {
      const res = await axios.post('/auth/forgot-password', { email: forgotEmail.trim() });
      setForgotSuccess(true);
      setForgotMessage(res.data?.message || 'Password reset request sent to Managing Director and HR.');
      showToast('Password reset request sent to MD & HR!', 'success');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit reset request. Please check the email.';
      setForgotError(msg);
      showToast(msg, 'error');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-bg-primary relative overflow-hidden">
      {/* Winter Snowfall Overlay */}
      <SnowfallCanvas
        enabled={winterMode}
        density="normal"
        className="fixed inset-0 pointer-events-none z-20"
      />

      {/* Top-right Winter & Theme Toggles */}
      <div className="fixed top-4 right-4 sm:top-5 sm:right-5 z-30 flex items-center gap-2">
        {isWinterSeason && (
          <button
            type="button"
            onClick={toggleWinterMode}
            title={winterMode ? 'Disable Winter Theme' : 'Enable Winter Theme'}
            className={`p-2 rounded-full border backdrop-blur-md transition-all cursor-pointer ${
              winterMode
                ? 'bg-sky-500/15 border-sky-400/40 text-sky-600 dark:text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.25)]'
                : 'bg-bg-secondary/80 border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            <Snowflake size={17} />
          </button>
        )}
        <button
          type="button"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 rounded-full border border-border bg-bg-secondary/80 backdrop-blur-md text-text-secondary hover:text-text-primary transition-all cursor-pointer"
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>

      {/* Left side - Branding (Hidden on mobile) */}
      <div className={`hidden lg:flex flex-col justify-center items-center w-1/2 border-r border-border p-12 relative overflow-hidden ${
        winterMode
          ? 'bg-gradient-to-br from-[#dceafa] via-[#e8f2fc] to-[#f2f7fe] dark:from-[#0f172a] dark:via-[#111c33] dark:to-[#0a0f1d]'
          : 'bg-bg-secondary'
      }`}>
        {winterMode && (
          <div
            className="pointer-events-none absolute inset-0 opacity-80 dark:opacity-55"
            style={{
              background:
                'radial-gradient(circle at 22% 20%, rgba(125,211,252,0.22), transparent 48%), radial-gradient(circle at 80% 82%, rgba(255,202,34,0.12), transparent 48%)',
            }}
          />
        )}
        <div className="max-w-md relative z-10">
          <div className="flex items-center mb-6">
            <img src="/logo-round.svg" alt="Madhura Logo" className="w-16 h-16 mr-4 shadow-[0_0_15px_rgba(255,202,34,0.3)] rounded-full" />
            <h1 className="text-5xl font-extrabold tracking-tight">
              <span className="text-[#1b2b4c] text-[color:var(--text-primary)]">Madhura</span><span className="text-[#ffca22]">Workspace</span>
            </h1>
          </div>
          <p className="text-text-secondary text-lg leading-relaxed">
            The minimalist, all-in-one platform for modern teams. Streamline your workflow, collaborate seamlessly, and achieve more.
          </p>
        </div>
      </div>

      {/* Right side - Form (Clean, open layout without card container) */}
      <div className={`w-full lg:w-1/2 flex items-center justify-center px-5 pt-16 pb-14 sm:p-8 lg:p-12 relative z-10 ${
        winterMode
          ? 'bg-gradient-to-b from-[#e8f1fb] via-[#eef5fc] to-[#f4f8fd] dark:bg-none'
          : ''
      }`}>
        <div className="w-full max-w-sm relative">
          <div className="mb-8 lg:hidden flex items-center">
            <img src="/logo-round.svg" alt="Madhura Logo" className="w-10 h-10 mr-3 shadow-[0_0_10px_rgba(255,202,34,0.3)] rounded-full" />
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              <span className="text-[#1b2b4c] text-[color:var(--text-primary)]">Madhura</span><span className="text-[#ffca22]">WS</span>
            </h1>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight mb-2 flex items-center gap-2">
            {winterMode ? (
              <>
                <Snowflake size={22} className="text-sky-500 dark:text-sky-300 shrink-0" />
                <span>{isNewYearWindow ? 'Happy New Year' : 'Happy holidays'}</span>
              </>
            ) : (
              'Welcome back'
            )}
          </h2>
          <p className="text-text-secondary mb-8">Please enter your details to sign in.</p>

          {sessionExpiredNotice && (
            <div className="bg-accent-blue/10 border border-accent-blue/20 text-accent-blue px-4 py-3 rounded-xl mb-6 text-sm flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-2">
                <Clock size={16} className="shrink-0 text-accent-blue" />
                <span>Your session has expired. Please sign in again to continue.</span>
              </div>
              <button 
                type="button" 
                onClick={() => setSessionExpiredNotice(false)} 
                className="text-text-secondary hover:text-text-primary ml-2 p-1 rounded"
              >
                <X size={14} />
              </button>
            </div>
          )}

          {error && (
            <div className="bg-danger/10 text-danger px-4 py-3 rounded-lg mb-6 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-2">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/75 dark:bg-transparent border border-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-blue transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-text-primary">Password</label>
                <button
                  type="button"
                  onClick={handleOpenForgot}
                  className="text-xs font-semibold text-accent-blue hover:text-amber-500 hover:underline transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/75 dark:bg-transparent border border-border rounded-lg px-4 py-3 pr-10 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-blue transition-colors"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary focus:outline-none cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className={`relative ${winterMode ? 'mt-5' : 'mt-2'}`}>
              {winterMode && (
                <SnowCap
                  variant="wide"
                  className="absolute bottom-full -mb-[3px] left-1 right-1 h-5 z-10"
                />
              )}
              <button 
                type="submit" 
                className="w-full bg-[#1b2b4c] text-white hover:bg-[#ffca22] hover:text-[#1b2b4c] hover:shadow-lg hover:-translate-y-0.5 font-bold py-3 px-4 rounded-lg transition-all duration-300 cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-border/40 text-center">
            <p className="text-xs text-text-secondary flex items-center justify-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              Enterprise Workspace &bull; Invite-Only Access
            </p>
            <p className="text-[11px] text-text-secondary/70 mt-1">
              New team members and password resets are provisioned by Managing Director / HR.
            </p>
          </div>
        </div>
      </div>

      {/* Creative Winter Landscape: Snow hills & minimalist pine silhouettes */}
      {winterMode && (
        <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-10 overflow-hidden leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-20 block"
          >
            {/* Minimalist winter pines on left & right */}
            <g className="fill-sky-900/15 dark:fill-sky-200/10">
              <polygon points="75,92 92,42 109,92" />
              <polygon points="102,94 116,54 130,94" />
              <polygon points="1310,92 1326,46 1342,92" />
              <polygon points="1338,94 1356,38 1374,94" />
            </g>
            {/* Back snow hill */}
            <path
              d="M0,74 C240,36 480,92 760,62 C1020,34 1240,84 1440,52 L1440,110 L0,110 Z"
              className="fill-sky-200/55 dark:fill-white/[0.05]"
            />
            {/* Front crisp snow drift */}
            <path
              d="M0,86 C300,58 580,98 920,74 C1160,56 1320,84 1440,70 L1440,110 L0,110 Z"
              className="fill-white/90 dark:fill-white/[0.09]"
            />
          </svg>
        </div>
      )}

      {/* ── FORGOT PASSWORD MODAL ── */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-bg-primary border border-border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-bg-secondary/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-accent-blue/10 text-accent-blue flex items-center justify-center">
                  <KeyRound size={18} />
                </div>
                <h3 className="font-bold text-text-primary text-base">Reset Password</h3>
              </div>
              <button 
                onClick={() => setShowForgotModal(false)}
                className="p-1 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {forgotSuccess ? (
                <div className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-text-primary">Request Dispatched!</h4>
                    <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
                      {forgotMessage}
                    </p>
                  </div>
                  <div className="p-3 bg-bg-secondary rounded-xl border border-border text-xs text-text-secondary text-left space-y-1">
                    <p className="font-semibold text-text-primary">What happens next?</p>
                    <p>&bull; MD or HR will set a new password for your account.</p>
                    <p>&bull; Contact your administrator or check with HR to receive your new login credentials.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="w-full py-2.5 bg-accent-blue hover:bg-accent-indigo text-white font-bold text-xs rounded-xl shadow-sm transition-all cursor-pointer mt-2"
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Enter your registered email address below. A password reset request will be automatically dispatched to your <strong className="text-text-primary">Managing Director (MD)</strong> and <strong className="text-text-primary">HR</strong> to set a new password for you.
                  </p>

                  {forgotError && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-danger/10 text-danger text-xs font-medium">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{forgotError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-text-primary mb-1.5">Registered Email</label>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-bg-secondary border border-border rounded-xl px-3.5 py-2.5 text-xs text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
                      required
                      autoFocus
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(false)}
                      className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={forgotLoading}
                      className="px-5 py-2 rounded-xl bg-accent-blue hover:bg-accent-indigo text-white text-xs font-bold shadow-sm transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {forgotLoading ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <span>Request Reset from MD / HR</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
