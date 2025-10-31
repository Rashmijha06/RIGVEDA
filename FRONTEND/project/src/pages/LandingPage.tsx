import { BookOpen, Gamepad2, User, Sparkles, Clock, ArrowLeftRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import VideoScrollAnimation from '../components/VideoScrollAnimation.jsx';
import gsap from 'gsap';
// Simple GSAP animation component for the landing page
function LandingAnimation() {
  const animRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (animRef.current) {
      gsap.fromTo(
        animRef.current,
        { opacity: 0, y: -40 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      );
    }
  }, []);
  return (
    <div ref={animRef} className="flex justify-center mb-8">
      <div className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-8 py-4 rounded-2xl shadow-lg text-3xl font-extrabold tracking-wide">
        Welcome to Rigveda Reload
      </div>
    </div>
  );
}

interface LandingPageProps {
  onNavigate: (page: 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology') => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-orange-600" />
              <h1 className="text-2xl font-bold text-gray-900">RIGVEDA_RELOAD</h1>
            </div>
            <button
              onClick={() => onNavigate('profile')}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors"
            >
              <User className="w-5 h-5" />
              <span>Profile</span>
            </button>
          </div>
        </div>
      </nav>

        {/* Full-viewport hero section (full-bleed) - placed before the centered main content */}
      <section className="relative w-screen h-screen overflow-hidden mb-12">
        <VideoScrollAnimation />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
          <LandingAnimation />
          <div className="mb-8">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Rediscover the Ancient Wisdom
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Journey through the sacred verses of the Rigveda, brought to life through modern technology
            </p>
          </div>
        </div>
      </section>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Rediscover the Ancient Wisdom
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Journey through the sacred verses of the Rigveda, brought to life through modern technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/6532373/pexels-photo-6532373.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Ancient Rigveda manuscripts"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <p className="text-white text-xl font-semibold p-6">Sacred Vedic Manuscripts</p>
            </div>
          </div>

          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/12967142/pexels-photo-12967142.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Hindu deity Indra"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <p className="text-white text-xl font-semibold p-6">Indra - King of Deities</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <button
            onClick={() => onNavigate('game')}
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-orange-500"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full group-hover:scale-110 transition-transform">
                <Gamepad2 className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Guess the Deity</h3>
            <p className="text-gray-600 leading-relaxed">
              Test your knowledge of Vedic deities through an engaging quiz experience
            </p>
          </button>

          <button
            onClick={() => onNavigate('explore')}
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-orange-500"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full group-hover:scale-110 transition-transform">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Rigveda Exploration</h3>
            <p className="text-gray-600 leading-relaxed">
              Explore the sacred texts with accurate translations and commentary
            </p>
          </button>

          <button
            onClick={() => onNavigate('timeline')}
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-orange-500"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full group-hover:scale-110 transition-transform">
                <Clock className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Historical Timeline</h3>
            <p className="text-gray-600 leading-relaxed">
              Explore multiple perspectives on Indian history from ancient to modern
            </p>
          </button>

          <button
            onClick={() => onNavigate('mythology')}
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-orange-500"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full group-hover:scale-110 transition-transform">
                <ArrowLeftRight className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Mythology Comparison</h3>
            <p className="text-gray-600 leading-relaxed">
              Compare Greek and Indian mythological traditions and their parallels
            </p>
          </button>

          <button
            onClick={() => onNavigate('profile')}
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-orange-500"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-red-500 to-pink-500 rounded-full group-hover:scale-110 transition-transform">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Your Profile</h3>
            <p className="text-gray-600 leading-relaxed">
              Track your progress and manage your personal learning journey
            </p>
          </button>
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur-sm mt-24 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          <p className="text-lg">Preserving ancient wisdom for modern minds</p>
          <p className="mt-2">RIGVEDA_RELOAD &copy; 2025</p>
        </div>
      </footer>
    </div>
  );
}
