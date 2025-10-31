
// import { BookOpen, Flame, Sparkles } from 'lucide-react';

// export default function Pariksha() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-amber-900 py-12 px-4">
//       <div className="max-w-4xl mx-auto">
//         <div className="text-center mb-12">
//           <Flame className="w-24 h-24 text-amber-300 mx-auto mb-6 animate-pulse" />
//           <h1 className="text-6xl font-bold text-amber-50 mb-4">Pariksha</h1>
//           <p className="text-2xl text-amber-200">The Sacred Testing Begins</p>
//         </div>

//         <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-12">
//           <div className="text-center mb-12">
//             <Sparkles className="w-16 h-16 text-amber-600 mx-auto mb-6" />
//             <h2 className="text-4xl font-bold text-amber-900 mb-4">
//               You Have Chosen the Path of Fire
//             </h2>
//             <p className="text-xl text-amber-800 leading-relaxed">
//               Your conviction has brought you to the threshold of the Pariksha.
//               Here, your knowledge, wisdom, and devotion will be tested by the ancient traditions.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//             <div className="bg-white rounded-xl p-6 shadow-lg text-center">
//               <BookOpen className="w-12 h-12 text-amber-600 mx-auto mb-4" />
//               <h3 className="text-xl font-bold text-amber-900 mb-2">Knowledge</h3>
//               <p className="text-amber-700">Test of Vedic wisdom</p>
//             </div>
//             <div className="bg-white rounded-xl p-6 shadow-lg text-center">
//               <Flame className="w-12 h-12 text-orange-600 mx-auto mb-4" />
//               <h3 className="text-xl font-bold text-amber-900 mb-2">Practice</h3>
//               <p className="text-amber-700">Test of ritual mastery</p>
//             </div>
//             <div className="bg-white rounded-xl p-6 shadow-lg text-center">
//               <Sparkles className="w-12 h-12 text-amber-600 mx-auto mb-4" />
//               <h3 className="text-xl font-bold text-amber-900 mb-2">Devotion</h3>
//               <p className="text-amber-700">Test of spiritual depth</p>
//             </div>
//           </div>

//           <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-8 text-center">
//             <p className="text-2xl text-amber-900 font-semibold italic mb-6">
//               "Through fire, the gold is purified. Through trials, the Rishi emerges."
//             </p>
//             <div className="text-amber-700 text-lg">
//               The testing modules will be integrated here...
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from 'react';
import { BookOpen, Flame, Sparkles, Send } from 'lucide-react';
import React, { Dispatch, SetStateAction } from 'react';

type Page = 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology' | 'rishi-selection' | 'Pariksha' | 'result'; // Ensure Page type is consistent

interface ParikshaProps {
  onComplete: (passed: boolean) => Promise<void>; // This now sends completion to App.jsx
  rishiFamilyId: string;
  onNavigate: Dispatch<SetStateAction<Page>>; // This is for general navigation if needed from Pariksha itself
}

export default function Pariksha({ onComplete, rishiFamilyId, onNavigate }: ParikshaProps) {
  const [loading, setLoading] = useState(false);

  const handleStartTest = async () => {
    setLoading(true);
    console.log(`Starting test for Rishi Family ID: ${rishiFamilyId}`);

    await new Promise(resolve => setTimeout(resolve, 1500));
    const mockResult = true;

    // Call the parent's (App.jsx's) onComplete function to signal the end of the Pariksha
    // Pass the familyId back so App.jsx can use it for profile updates
    await onComplete(mockResult); // <<< CALLING THE PARENT HANDLER

    setLoading(false);
    // Pariksha itself doesn't need to navigate directly here,
    // as onComplete will trigger the navigation logic in App.jsx.
    // However, if you want Pariksha to *also* navigate immediately after sending result,
    // you could do it here, but App.jsx's handler might override it.
    // It's generally better to let the parent (App.jsx) handle the post-completion navigation.
     onNavigate('home'); // or 'result'
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-amber-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Flame className="w-24 h-24 text-amber-300 mx-auto mb-6 animate-pulse" />
          <h1 className="text-6xl font-bold text-amber-50 mb-4">Pariksha</h1>
          <p className="text-2xl text-amber-200">The Sacred Testing Begins</p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-12">
          <div className="text-center mb-12">
            <Sparkles className="w-16 h-16 text-amber-600 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-amber-900 mb-4">
              You Have Chosen the Path of Fire
            </h2>
            <p className="text-xl text-amber-800 leading-relaxed">
              Your conviction has brought you to the threshold of the Pariksha.
              Here, your knowledge, wisdom, and devotion will be tested by the ancient traditions of **{rishiFamilyId}**.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <BookOpen className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-amber-900 mb-2">Knowledge</h3>
              <p className="text-amber-700">Test of Vedic wisdom</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <Flame className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-amber-900 mb-2">Practice</h3>
              <p className="text-amber-700">Test of ritual mastery</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <Sparkles className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-amber-900 mb-2">Devotion</h3>
              <p className="text-amber-700">Test of spiritual depth</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-8 text-center">
            <p className="text-2xl text-amber-900 font-semibold italic mb-6">
              "Through fire, the gold is purified. Through trials, the Rishi emerges."
            </p>
            
            <button
                onClick={handleStartTest}
                disabled={loading}
                className="mt-6 w-full md:w-auto px-10 py-4 bg-gradient-to-r from-red-600 to-orange-700 text-white rounded-full font-bold text-xl hover:from-red-700 hover:to-orange-800 transition duration-300 shadow-xl flex items-center justify-center space-x-3 disabled:opacity-50"
            >
                {loading ? (
                    <>
                        <Flame className="w-6 h-6 animate-spin" />
                        <span>Initiating Pariksha...</span>
                    </>
                ) : (
                    <>
                        <Send className="w-6 h-6" />
                        <span>Begin the Sacred Test</span>
                    </>
                )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}