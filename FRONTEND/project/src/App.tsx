// App.jsx
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabaseClient';
import Auth from './pages/Auth';
import RishiSelection from './pages/RishiSelection';
import LandingPage from './pages/LandingPage';
import GuessTheDeity from './pages/GuessTheDeity';
import RigvedaExploration from './pages/RigvedaExploration';
import UserProfile from './pages/UserProfile';
import Timeline from './pages/Timeline';
import Pariksha from './pages/Pariksha'; // Ensure this import is correct
import MythologyComparison from './pages/MythologyComparison';

// Add 'result' page to your Page type for post-Pariksha navigation
type Page = 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology' | 'rishi-selection' | 'Pariksha' | 'result';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [loading, setLoading] = useState(true);
  const [hasProfile, setHasProfile] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [selectedRishiFamilyIdForPariksha, setSelectedRishiFamilyIdForPariksha] = useState<string | null>(null); // <<< NEW STATE

  useEffect(() => {
    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        if (session?.user) {
          setUserId(session.user.id);
          await checkUserProfile(session.user.id);
        } else {
          setUserId(null);
          setHasProfile(false);
          setLoading(false);
        }
      })();
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      setUserId(session.user.id);
      await checkUserProfile(session.user.id);
    } else {
      setLoading(false);
    }
  };

  const checkUserProfile = async (uid: string) => {
    const { data } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', uid)
      .maybeSingle();

    if (data && data.rishi_family_id) {
      setHasProfile(true);
    } else {
      setHasProfile(false);
    }
    setLoading(false);
  };

  const handleAuthSuccess = async (uid: string) => {
    setUserId(uid);
    await checkUserProfile(uid);
  };

  // <<< NEW FUNCTION for when Pariksha completes
  const handleParikshaCompletion = async (passed: boolean, familyId: string) => {
    setLoading(true);
    // Update user profile with test completion status
    const { error } = await supabase
      .from('user_profiles')
      .update({
        has_completed_test: true,
        test_passed: passed,
        test_completion_date: new Date().toISOString(),
        rishi_family_id: familyId // Make sure to set family ID if not already set, or just ensure it's recorded
      })
      .eq('id', userId);

    if (error) {
      console.error('Error updating profile after test:', error);
    }
    setLoading(false);

    // After completion, navigate to a results page or home
    setCurrentPage('home'); // Or 'result' if you add a dedicated result page
    setSelectedRishiFamilyIdForPariksha(null); // Clear the ID after use
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'game':
        return <GuessTheDeity onNavigate={setCurrentPage} />;
      case 'explore':
        return <RigvedaExploration onNavigate={setCurrentPage} />;
      case 'profile':
        return <UserProfile onNavigate={setCurrentPage} />;
      case 'timeline':
        return <Timeline onNavigate={setCurrentPage} />;
      case 'mythology':
        return <MythologyComparison onNavigate={setCurrentPage} />;
      case 'rishi-selection':
        return userId ? (
          <RishiSelection
            onNavigate={setCurrentPage}
            userId={userId}
            // Pass the setter for selectedRishiFamilyIdForPariksha
            onStartPariksha={(familyId: string) => {
              setSelectedRishiFamilyIdForPariksha(familyId);
              setCurrentPage('Pariksha');
            }}
          />
        ) : null;
      case 'Pariksha':
        // Render Pariksha only if selectedRishiFamilyIdForPariksha is available
        return selectedRishiFamilyIdForPariksha && userId ? (
          <Pariksha
            onComplete={(passed) => handleParikshaCompletion(passed, selectedRishiFamilyIdForPariksha)}
            rishiFamilyId={selectedRishiFamilyIdForPariksha}
            onNavigate={setCurrentPage} // Pass setCurrentPage for internal navigation if Pariksha needs it
          />
        ) : (
          <LandingPage onNavigate={setCurrentPage} /> // Fallback if direct Pariksha access without ID
        );
      // case 'result': // Example if you add a result page
      //   return <ResultPage onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!userId) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  // If user is logged in but has no profile, always show RishiSelection
  if (userId && !hasProfile) {
    return (
      <RishiSelection
        onNavigate={setCurrentPage}
        userId={userId}
        onStartPariksha={(familyId: string) => {
          setSelectedRishiFamilyIdForPariksha(familyId);
          setCurrentPage('Pariksha');
        }}
      />
    );
  }

  return <div className="min-h-screen">{renderPage()}</div>;
}

export default App;