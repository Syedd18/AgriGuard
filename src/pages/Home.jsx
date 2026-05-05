import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Zap, MapPin, BarChart3, Shield, ArrowRight, Github, Twitter, Linkedin } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Real-time Monitoring',
      description: 'Monitor drone status, battery levels, and locations in real-time',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'GPS Tracking',
      description: 'Precise GPS coordinates and interactive map visualization',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics and reporting for farm operations',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure Access',
      description: 'Role-based access control and user management',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">AgriGuard</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition">About</a>
            <button
              onClick={() => navigate('/auth')}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/admin-portal')}
              className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium"
            >
              Admin Portal
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-3">
              <a href="#features" className="block text-gray-600 hover:text-gray-900">Features</a>
              <a href="#about" className="block text-gray-600 hover:text-gray-900">About</a>
              <button
                onClick={() => navigate('/auth')}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/admin-portal')}
                className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium"
              >
                Admin Portal
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
            🚀 Agricultural Drone Surveillance Platform
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Autonomous Farm Surveillance<br />
            <span className="text-green-600">Using UAV and Sensor Networks</span><br />
            <span className="text-sm md:text-lg font-semibold text-gray-700">Batch 4</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor your farm with cutting-edge drone technology. Real-time crop analysis, fleet management, and advanced analytics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => navigate('/auth')}
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold text-lg flex items-center justify-center gap-2"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/admin-portal')}
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold text-lg"
            >
              Admin Access
            </button>
          </div>
        </div>

        {/* Demo Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="text-3xl font-bold text-green-600">12</div>
            <p className="text-gray-600 mt-1">Active Drones</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="text-3xl font-bold text-blue-600">245</div>
            <p className="text-gray-600 mt-1">Farm Acres</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="text-3xl font-bold text-purple-600">98%</div>
            <p className="text-gray-600 mt-1">Uptime</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="text-3xl font-bold text-orange-600">24/7</div>
            <p className="text-gray-600 mt-1">Monitoring</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need for modern agricultural surveillance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About AgriGuard</h2>
            <p className="text-gray-600 mb-4">
              AgriGuard is an advanced agricultural drone surveillance platform designed to help modern farmers monitor and manage their operations efficiently.
            </p>
            <p className="text-gray-600 mb-4">
              With real-time monitoring, AI-powered crop analysis, and comprehensive analytics, AgriGuard empowers you to make data-driven decisions for your farm.
            </p>
            <div className="space-y-3 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <p className="text-gray-700"><strong>Real-time Monitoring:</strong> Track drone status and location live</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <p className="text-gray-700"><strong>AI Analysis:</strong> Automatic crop disease detection</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <p className="text-gray-700"><strong>Fleet Management:</strong> Manage multiple drones</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <p className="text-gray-700"><strong>Advanced Analytics:</strong> Detailed reports and insights</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-8 border border-gray-200">
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-4 border-l-4 border-green-600">
                <h3 className="font-semibold text-gray-900">Drone Fleet Management</h3>
                <p className="text-sm text-gray-600 mt-1">Manage up to 100+ drones with real-time status updates</p>
              </div>
              <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600">
                <h3 className="font-semibold text-gray-900">Mission Planning</h3>
                <p className="text-sm text-gray-600 mt-1">Plan and execute complex surveillance missions</p>
              </div>
              <div className="bg-white rounded-lg p-4 border-l-4 border-purple-600">
                <h3 className="font-semibold text-gray-900">Activity Logging</h3>
                <p className="text-sm text-gray-600 mt-1">Complete audit trail for all system activities</p>
              </div>
              <div className="bg-white rounded-lg p-4 border-l-4 border-orange-600">
                <h3 className="font-semibold text-gray-900">Role-Based Access</h3>
                <p className="text-sm text-gray-600 mt-1">Admin, Operator, and Viewer roles with permissions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Farm?</h2>
          <p className="text-lg mb-8 text-green-100">Join thousands of farmers using AgriGuard for smarter agriculture</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/auth')}
              className="px-8 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition font-semibold"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => navigate('/admin-portal')}
              className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-semibold"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-green-500" />
                <span className="text-lg font-bold text-white">AgriGuard</span>
              </div>
              <p className="text-sm">Advanced agricultural drone surveillance platform</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Follow</h3>
              <div className="flex gap-4">
                <Github className="w-5 h-5 hover:text-white cursor-pointer transition" />
                <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition" />
                <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition" />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 AgriGuard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
