import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Home, User, Trophy, BookOpen, Award, TrendingUp } from 'lucide-react';

interface UserProfileProps {
  onNavigate: (page: 'home' | 'game' | 'explore' | 'profile') => void;
}

export default function UserProfile({ onNavigate }: UserProfileProps) {
  const [userName] = useState('Vedic Scholar');
  const [userStats] = useState({
    quizzesCompleted: 12,
    averageScore: 4.2,
    totalPoints: 850,
    hymnsRead: 24,
    consecutiveDays: 7,
    rank: 'Advanced Learner'
  });

  const recentActivity = [
    { id: 1, type: 'quiz', title: 'Guess the Deity Quiz', score: 5, date: '2025-10-18' },
    { id: 2, type: 'read', title: 'Hymn to Agni (1.1)', date: '2025-10-18' },
    { id: 3, type: 'quiz', title: 'Guess the Deity Quiz', score: 4, date: '2025-10-17' },
    { id: 4, type: 'read', title: 'The Slaying of Vritra (1.32)', date: '2025-10-17' },
    { id: 5, type: 'read', title: 'Hymn of Creation (10.129)', date: '2025-10-16' }
  ];

  const achievements = [
    { id: 1, name: 'First Steps', description: 'Complete your first quiz', icon: '🎯', earned: true },
    { id: 2, name: 'Perfect Score', description: 'Get all questions correct', icon: '💯', earned: true },
    { id: 3, name: 'Devoted Reader', description: 'Read 10 hymns', icon: '📚', earned: true },
    { id: 4, name: 'Week Warrior', description: '7 day streak', icon: '🔥', earned: true },
    { id: 5, name: 'Vedic Master', description: 'Complete 50 quizzes', icon: '🏆', earned: false },
    { id: 6, name: 'Scholar', description: 'Read 100 hymns', icon: '✨', earned: false }
  ];

  // Minimal account card component (kept inside the page to avoid adding new files)
  const AccountCard = () => {
    const [email, setEmail] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const signIn = async () => {
      if (!email) return alert('Please enter an email address');
      setLoading(true);
      try {
        const { error } = await supabase.auth.signInWithOtp({ email });
        if (error) alert(error.message);
        else alert('Magic link sent — check your email');
      } catch (e) {
        // fallback
        // @ts-ignore
        alert(e?.message || String(e));
      } finally {
        setLoading(false);
      }
    };

    const signOut = async () => {
      setLoading(true);
      try {
        const { error } = await supabase.auth.signOut();
        if (error) alert(error.message);
        else alert('Signed out');
      } catch (e) {
        // @ts-ignore
        alert(e?.message || String(e));
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="space-y-3">
        <input
          className="w-full rounded-md border px-3 py-2"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="flex space-x-2">
          <button
            onClick={signIn}
            className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Sending…' : 'Send magic link'}
          </button>
          <button
            onClick={signOut}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-60"
            disabled={loading}
          >
            Sign out
          </button>
        </div>
        <p className="text-xs text-gray-500">This is a minimal example — adapt to your auth flow.</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <User className="w-8 h-8 text-orange-600" />
              <h1 className="text-2xl font-bold text-gray-900">Your Profile</h1>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{userName}</h2>
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 rounded-full font-semibold">
                {userStats.rank}
              </div>
            </div>

            {/* Minimal Supabase auth example (magic-link sign in) */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Account</h3>
              <p className="text-sm text-gray-600 mb-3">Sign in with an email magic link (Supabase).</p>
              <AccountCard />
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-transparent rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Trophy className="w-6 h-6 text-orange-600" />
                    <span className="text-gray-700">Total Points</span>
                  </div>
                  <span className="font-bold text-gray-900">{userStats.totalPoints}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-transparent rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Award className="w-6 h-6 text-orange-600" />
                    <span className="text-gray-700">Quizzes</span>
                  </div>
                  <span className="font-bold text-gray-900">{userStats.quizzesCompleted}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-transparent rounded-lg">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                    <span className="text-gray-700">Avg Score</span>
                  </div>
                  <span className="font-bold text-gray-900">{userStats.averageScore}/5</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-transparent rounded-lg">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-6 h-6 text-orange-600" />
                    <span className="text-gray-700">Hymns Read</span>
                  </div>
                  <span className="font-bold text-gray-900">{userStats.hymnsRead}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-transparent rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🔥</span>
                    <span className="text-gray-700">Day Streak</span>
                  </div>
                  <span className="font-bold text-gray-900">{userStats.consecutiveDays}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Achievements</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      achievement.earned
                        ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-300'
                        : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <span className="text-3xl">{achievement.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 mb-1">{achievement.name}</h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                        {achievement.earned && (
                          <span className="inline-block mt-2 text-xs font-semibold text-green-600">
                            Unlocked
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        activity.type === 'quiz'
                          ? 'bg-gradient-to-br from-orange-500 to-red-500'
                          : 'bg-gradient-to-br from-amber-500 to-orange-500'
                      }`}>
                        {activity.type === 'quiz' ? (
                          <Trophy className="w-6 h-6 text-white" />
                        ) : (
                          <BookOpen className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                        <p className="text-sm text-gray-600">{activity.date}</p>
                      </div>
                    </div>
                    {activity.type === 'quiz' && activity.score && (
                      <div className="text-right">
                        <span className="text-lg font-bold text-orange-600">{activity.score}/5</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
