import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  Shield,
  Wifi,
  Radio,
  Leaf,
  Check,
  ChevronRight,
} from 'lucide-react';

// ---------- Floating particle canvas ----------
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.offsetWidth;
        this.y = Math.random() * canvas.offsetHeight;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.pulse = Math.random() * Math.PI * 2;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulse += 0.02;
        if (this.x < 0 || this.x > canvas.offsetWidth) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.offsetHeight) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140, 160, 145, ${this.opacity * 0.6})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    // Draw connections
    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(140, 160, 145, ${0.04 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      drawLines();
      animationId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  );
}

// ---------- Animated drone SVG ----------
function DroneSVG() {
  return (
    <div className="relative w-56 h-56 mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Signal rings */}
        {/* Drone body */}
        <ellipse cx="100" cy="105" rx="18" ry="10" fill="#1a4028" opacity="0.9" />
        <ellipse cx="100" cy="103" rx="16" ry="9" fill="#22543d" />
        <circle cx="100" cy="103" r="5" fill="#38a169" opacity="0.7" />

        {/* Arms */}
        <line x1="84" y1="97" x2="55" y2="78" stroke="#22543d" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1="97" x2="145" y2="78" stroke="#22543d" strokeWidth="3" strokeLinecap="round" />
        <line x1="84" y1="109" x2="55" y2="128" stroke="#22543d" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1="109" x2="145" y2="128" stroke="#22543d" strokeWidth="3" strokeLinecap="round" />

        {/* Propeller circles */}
        <circle cx="55" cy="78" r="3" fill="#1a4028" />
        <circle cx="145" cy="78" r="3" fill="#1a4028" />
        <circle cx="55" cy="128" r="3" fill="#1a4028" />
        <circle cx="145" cy="128" r="3" fill="#1a4028" />

        {/* Spinning propellers */}
        <g>
          <ellipse cx="55" cy="78" rx="16" ry="3" fill="rgba(34,84,61,0.35)">
            <animateTransform attributeName="transform" type="rotate" from="0 55 78" to="360 55 78" dur="0.3s" repeatCount="indefinite" />
          </ellipse>
        </g>
        <g>
          <ellipse cx="145" cy="78" rx="16" ry="3" fill="rgba(34,84,61,0.35)">
            <animateTransform attributeName="transform" type="rotate" from="0 145 78" to="360 145 78" dur="0.25s" repeatCount="indefinite" />
          </ellipse>
        </g>
        <g>
          <ellipse cx="55" cy="128" rx="16" ry="3" fill="rgba(34,84,61,0.35)">
            <animateTransform attributeName="transform" type="rotate" from="0 55 128" to="360 55 128" dur="0.28s" repeatCount="indefinite" />
          </ellipse>
        </g>
        <g>
          <ellipse cx="145" cy="128" rx="16" ry="3" fill="rgba(34,84,61,0.35)">
            <animateTransform attributeName="transform" type="rotate" from="0 145 128" to="360 145 128" dur="0.32s" repeatCount="indefinite" />
          </ellipse>
        </g>

        {/* Camera lens */}
        <circle cx="100" cy="112" r="3" fill="#111" />
        <circle cx="100" cy="112" r="1.5" fill="#38a169" opacity="0.5" />

        {/* Drone hover animation */}
        <animateTransform attributeName="transform" type="translate" values="0,0; 0,-4; 0,0; 0,4; 0,0" dur="4s" repeatCount="indefinite" />
      </svg>

      {/* Shadow below drone */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-3 bg-black/10 rounded-full"
        style={{ animation: 'pulse 4s ease-in-out infinite' }}
      />
    </div>
  );
}

// ---------- Feature pill ----------
function FeaturePill({ icon: Icon, text, delay }) {
  return (
    <div
      className="flex items-center gap-2 bg-green-900/20 border border-green-800/20 px-4 py-2 rounded-full text-green-300/80 text-sm"
      style={{ animation: `fadeSlideUp 0.6s ease ${delay}s both` }}
    >
      <Icon size={14} className="text-green-400" />
      <span>{text}</span>
    </div>
  );
}

// ---------- Input component ----------
function AuthInput({ icon: Icon, type, placeholder, value, onChange, delay }) {
  const [showPwd, setShowPwd] = useState(false);
  const isPassword = type === 'password';

  return (
    <div
      className="relative group"
      style={{ animation: `fadeSlideUp 0.5s ease ${delay}s both` }}
    >
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors">
        <Icon size={18} />
      </div>
      <input
        type={isPassword && showPwd ? 'text' : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl pl-12 pr-12 py-3.5 text-sm text-gray-800 placeholder-gray-400
          focus:outline-none focus:border-green-600 focus:bg-white
          transition-all duration-300"
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPwd(!showPwd)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </div>
  );
}

// ---------- Password strength ----------
function PasswordStrength({ password }) {
  const getStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strength = getStrength();
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];

  if (!password) return null;

  return (
    <div className="space-y-2" style={{ animation: 'fadeSlideUp 0.3s ease both' }}>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-1.5 flex-1 rounded-full transition-all duration-500"
            style={{
              backgroundColor: i < strength ? colors[strength - 1] : '#e5e7eb',
            }}
          />
        ))}
      </div>
      <p className="text-xs font-medium" style={{ color: colors[strength - 1] || '#9ca3af' }}>
        {strength > 0 ? labels[strength - 1] : 'Too short'}
      </p>
    </div>
  );
}

// ========== MAIN AUTH COMPONENT ==========
export default function Auth() {
  const navigate = useNavigate();
  const { login: contextLogin, setUserData } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        // Supabase login only - no fallback
        if (!formData.email || !formData.password) {
          setError('Please enter email and password');
          setIsLoading(false);
          return;
        }

        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (signInError) {
          setError(signInError.message || 'Invalid credentials. Please try again.');
          setIsLoading(false);
          return;
        }

        if (data?.user) {
          // Successful Supabase login
          const userData = {
            id: data.user.id,
            email: data.user.email,
            name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
            role: data.user.user_metadata?.role || 'operator',
          };
          
          setUserData(userData);
          setShowSuccess(true);
          setTimeout(() => {
            navigate('/dashboard');
          }, 1500);
        }
      } else {
        // Supabase sign up only - no fallback
        if (!formData.email || !formData.password || !formData.name) {
          setError('Please enter all required fields');
          setIsLoading(false);
          return;
        }

        const { data, error: signUpError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              name: formData.name,
              role: 'operator',
            },
          },
        });

        if (signUpError) {
          setError(signUpError.message || 'Sign up failed. Please try again.');
          setIsLoading(false);
          return;
        }

        if (data?.user) {
          setError(''); // Clear any errors
          setShowSuccess(true);
          setTimeout(() => {
            setIsLogin(true);
            setFormData({ name: '', email: '', password: '' });
            setShowSuccess(false);
          }, 1500);
        }
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
      console.error('Auth error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  // Success overlay
  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-[#0c1a0f] flex items-center justify-center z-50">
        <div className="text-center" style={{ animation: 'scaleIn 0.5s ease both' }}>
          <div className="w-20 h-20 rounded-full bg-green-700 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-white" strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome to AgriGuard</h2>
          <p className="text-gray-400">Initializing surveillance systems...</p>
          <div className="mt-6 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-green-600"
                style={{
                  animation: `bounce 1s ease ${i * 0.15}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* ---------- LEFT PANEL — Brand / Illustration ---------- */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden bg-[#0c1a0f]">
        {/* Clean background */}

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Top — Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-800 flex items-center justify-center text-white font-black text-lg">
              AG
            </div>
            <div>
              <h1 className="text-white font-bold text-xl tracking-tight">AgriGuard</h1>
              <p className="text-gray-500 text-xs">Farm Drone Surveillance</p>
            </div>
          </div>

          {/* Center — Illustration + tagline */}
          <div className="flex-1 flex flex-col items-center justify-center -mt-8">
            <DroneSVG />

            <h2
              className="text-4xl font-extrabold text-white text-center mt-8 leading-tight"
              style={{ animation: 'fadeSlideUp 0.6s ease 0.2s both' }}
            >
              Intelligent Farm<br />
              <span className="text-green-500">
                Surveillance System
              </span>
            </h2>
            <p
              className="text-gray-500 text-center mt-4 max-w-sm text-sm leading-relaxed"
              style={{ animation: 'fadeSlideUp 0.6s ease 0.4s both' }}
            >
              Monitor your fields with AI-powered drones. Real-time analysis,
              autonomous patrolling, and smart alerts — all in one dashboard.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <FeaturePill icon={Shield} text="Encrypted Data" delay={0.5} />
              <FeaturePill icon={Wifi} text="Live Telemetry" delay={0.6} />
              <FeaturePill icon={Radio} text="Multi-Drone Fleet" delay={0.7} />
              <FeaturePill icon={Leaf} text="Crop Health AI" delay={0.8} />
            </div>
          </div>

          {/* Bottom — Stats */}
          <div className="grid grid-cols-3 gap-4" style={{ animation: 'fadeSlideUp 0.6s ease 0.9s both' }}>
            {[
              { value: '2,400+', label: 'Farms Protected' },
              { value: '99.9%', label: 'System Uptime' },
              { value: '150K+', label: 'Acres Monitored' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- RIGHT PANEL — Form ---------- */}
      <div className="flex-1 flex items-center justify-center bg-white relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #9ca3af 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-10 w-full max-w-md px-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-green-800 flex items-center justify-center text-white font-black text-base">
              AG
            </div>
            <span className="text-xl font-bold text-gray-900">AgriGuard</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              {isLogin
                ? 'Sign in to access your surveillance dashboard'
                : 'Start monitoring your farm with AI-powered drones'}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                isLogin
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                !isLogin
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            )}

            {!isLogin && (
              <AuthInput
                icon={User}
                type="text"
                placeholder="Full name"
                value={formData.name}
                onChange={updateField('name')}
                delay={0}
              />
            )}

            <AuthInput
              icon={Mail}
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={updateField('email')}
              delay={isLogin ? 0 : 0.05}
            />

            <AuthInput
              icon={Lock}
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={updateField('password')}
              delay={isLogin ? 0.05 : 0.1}
            />

            {!isLogin && <PasswordStrength password={formData.password} />}

            {isLogin && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-green-700 focus:ring-green-400 accent-green-700"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-green-700 hover:text-green-800 font-medium transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            {!isLogin && (
              <label className="flex items-start gap-2.5 text-sm cursor-pointer" style={{ animation: 'fadeSlideUp 0.5s ease 0.15s both' }}>
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-green-700 focus:ring-green-400 mt-0.5 accent-green-700"
                />
                <span className="text-gray-500">
                  I agree to the{' '}
                  <button type="button" className="text-green-700 hover:underline font-medium">Terms of Service</button>
                  {' '}and{' '}
                  <button type="button" className="text-green-700 hover:underline font-medium">Privacy Policy</button>
                </span>
              </label>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full relative bg-green-700 hover:bg-green-600
                text-white font-semibold py-3.5 rounded-xl
                transition-all duration-200
                disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center gap-2 group overflow-hidden mt-6"
            >
              {isLoading ? (
                <div className="flex items-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>{isLogin ? 'Authenticating...' : 'Creating account...'}</span>
                </div>
              ) : (
                <>
                  <span>{isLogin ? 'Sign In to Dashboard' : 'Create Account'}</span>
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </>
              )}


            </button>
          </form>

          {/* Demo credentials info */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs font-semibold text-blue-900 mb-2">💡 Dev Mode - Test Credentials:</p>
            <p className="text-xs text-blue-800">Any email/password combination works for testing. Use <code className="bg-white px-1 rounded">any@test.com</code> with any password.</p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">OR CONTINUE WITH</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social login */}
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                name: 'Google',
                svg: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                ),
              },
              {
                name: 'Microsoft',
                svg: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <rect x="1" y="1" width="10" height="10" fill="#F25022" />
                    <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
                    <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
                    <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
                  </svg>
                ),
              },
              {
                name: 'SSO',
                svg: <Shield size={18} className="text-gray-600" />,
              },
            ].map((provider) => (
              <button
                key={provider.name}
                type="button"
                className="flex items-center justify-center gap-2 border-2 border-gray-100 rounded-xl py-3 hover:border-gray-200 hover:bg-gray-50 transition-all duration-200 group"
              >
                {provider.svg}
                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-800">{provider.name}</span>
              </button>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 mt-8">
            Protected by enterprise-grade encryption{' '}
            <Shield size={12} className="inline text-gray-400" />{' '}
            <br />
            <span className="text-gray-300">AgriGuard v2.4 — Secure Agricultural Intelligence</span>
          </p>
        </div>
      </div>

      {/* ANIMATIONS — injected via style tag */}
      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes bounce {
          0%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px);
          }
        }
      `}</style>
    </div>
  );
}
