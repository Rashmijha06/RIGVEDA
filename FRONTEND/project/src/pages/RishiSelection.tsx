// import { useState, useEffect } from 'react';
// import { CheckCircle, XCircle, BookOpen, X } from 'lucide-react';
// import { supabase } from '../lib/supabaseClient';
// import Pariksha from './Pariksha';


// interface RishiSelectionProps {
//   onNavigate: (page: 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology' | 'rishi-selection') => void;
//   userId: string;
// }

// interface RishiFamily {
//   id: string;
//   name: string;
//   founder: string;
//   mandala: number;
//   description: string;
//   characteristics: string;
//   famous_hymns: string[];
//   specialty: string;
//   avatar_image: string;
// }

// const avatarOptions = [
//   { id: 1, name: 'Forest Sage', imageUrl: '/videos/images/Gemini_Generated_Image_pbaoorpbaoorpbao.png' },
//   { id: 2, name: 'Royal Disicple', imageUrl: '/videos/images/Gemini_Generated_Image_pivflopivflopivf.png' },
//   { id: 3, name: 'Arayani', imageUrl: '/videos/images/Gemini_Generated_Image_rqx62urqx62urqx6.png' },
//   { id: 4, name: 'Wandering seeker', imageUrl: '/videos/images/Gemini_Generated_Image_jdjeozjdjeozjdje.png' },
//   { id: 5, name: 'Brahmin Kumar', imageUrl: '/videos/images/Gemini_Generated_Image_c688zsc688zsc688.png' },
//   { id: 6, name: 'Student of Vedas', imageUrl: '/videos/images/Gemini_Generated_Image_a1cuwwa1cuwwa1cu.png' }
// ];

// export default function RishiSelection({ onNavigate, userId }: RishiSelectionProps) {
//   const [step, setStep] = useState<'avatar' | 'family' | 'question' | 'test'>('avatar');
//   const [selectedAvatar, setSelectedAvatar] = useState<number | null>(null);
//   const [rishiFamilies, setRishiFamilies] = useState<RishiFamily[]>([]);
//   const [selectedFamily, setSelectedFamily] = useState<RishiFamily | null>(null);
//   const [viewingFamily, setViewingFamily] = useState<RishiFamily | null>(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchRishiFamilies();
//     checkExistingProfile();
//   }, []);

//   const checkExistingProfile = async () => {
//     const { data } = await supabase
//       .from('user_profiles')
//       .select('*')
//       .eq('id', userId)
//       .maybeSingle();

//     if (data && data.rishi_family_id) {
//       onNavigate('home');
//     }
//   };

//   const fetchRishiFamilies = async () => {
//     console.log("Attempting to fetch rishi families...");
    
//     const { data, error } = await supabase
//       .from('rishi_families')
//       .select('*')
//       .order('mandala');

//     if (error) {
//       console.error('Error fetching rishi families:', error);
//     } else {
//       setRishiFamilies(data || []);
//     }
//   };

//   const handleAvatarSelect = (id: number) => {
//     setSelectedAvatar(id);
//   };

//   const handleAvatarConfirm = () => {
//     if (selectedAvatar) {
//       setStep('family');
//     }
//   };

//   const handleFamilyClick = (family: RishiFamily) => {
//     setViewingFamily(family);
//   };

//   const handleFamilyConfirm = () => {
//     if (viewingFamily) {
//       setSelectedFamily(viewingFamily);
//       setViewingFamily(null);
//       setStep('question');
//     }
//   };

//   const handleWorthyResponse = async (isWorthy: boolean) => {
//     if (!selectedFamily || selectedAvatar === null) return;

//     setLoading(true);

//     const { error } = await supabase
//       .from('user_profiles')
//       .upsert({
//         id: userId,
//         avatar_url: `avatar_${selectedAvatar}`,
//         rishi_family_id: selectedFamily.id,
//         has_completed_test: false,
//         updated_at: new Date().toISOString()
//       });

//     if (error) {
//       console.error('Error saving profile:', error);
//       setLoading(false);
//       return;
//     }

//     // Navigate to the appropriate page based on the user's choice
//     if (isWorthy) {
//       // keep the test flow inside this component so Pariksha is not a global page
//       setStep('test');
//     } else {
//       // If user chooses to explore more, navigate to landing page
//       onNavigate('home' as 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology' | 'rishi-selection');
//     }

//     setLoading(false);
//   };

//   if (step === 'avatar') {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 flex items-center justify-center p-4">
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

//         <div className="max-w-5xl w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 md:p-12 relative border-4 border-amber-700">
//           <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
//             <div className="bg-gradient-to-br from-yellow-600 to-amber-700 px-8 py-3 rounded-full border-4 border-amber-50 shadow-xl">
//               <h2 className="text-2xl md:text-3xl font-bold text-amber-50">Choose Your Avatar</h2>
//             </div>
//           </div>

//           <div className="mt-8 mb-6 text-center">
//             <p className="text-lg text-amber-900 font-medium">Select an avatar that represents your spiritual journey</p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-10">
//             {avatarOptions.map((avatar) => (
//               <button
//                 key={avatar.id}
//                 onClick={() => handleAvatarSelect(avatar.id)}
//                 className={`group relative transition-all duration-300 ${
//                   selectedAvatar === avatar.id ? 'scale-110' : 'hover:scale-105'
//                 }`}
//               >
//                 <div className={`relative rounded-full aspect-square overflow-hidden border-4 transition-all duration-300 ${
//                   selectedAvatar === avatar.id
//                     ? 'border-yellow-600 shadow-2xl ring-4 ring-yellow-400'
//                     : 'border-amber-600 shadow-lg hover:border-yellow-500'
//                 }`}>
//                   {avatar.imageUrl ? (
//                     <img 
//                       src={avatar.imageUrl} 
//                       alt={avatar.name}
//                       className="absolute inset-0 w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-300 ${
//                       selectedAvatar === avatar.id
//                         ? 'from-yellow-600 to-amber-700'
//                         : 'from-amber-700 to-yellow-900 group-hover:from-amber-600 group-hover:to-yellow-800'
//                     }`}>
//                       <div className="absolute inset-0 flex items-center justify-center">
//                         <span className="text-amber-100 text-xs font-semibold">Image Placeholder</span>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//                 <p className={`mt-3 font-bold text-center transition-colors duration-300 ${
//                   selectedAvatar === avatar.id ? 'text-yellow-700' : 'text-amber-800'
//                 }`}>
//                   {avatar.name}
//                 </p>
//               </button>
//             ))}
//           </div>

//           <button
//             onClick={handleAvatarConfirm}
//             disabled={!selectedAvatar}
//             className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${
//               selectedAvatar
//                 ? 'bg-gradient-to-r from-yellow-600 to-amber-700 text-amber-50 hover:from-yellow-700 hover:to-amber-800 shadow-xl hover:shadow-2xl'
//                 : 'bg-gray-400 text-gray-200 cursor-not-allowed'
//             }`}
//           >
//             Continue to Family Selection
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (step === 'family') {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 py-12 px-4">
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

//         <div className="max-w-6xl mx-auto relative">
//           <div className="text-center mb-12">
//             <div className="inline-block bg-gradient-to-br from-yellow-600 to-amber-700 px-10 py-4 rounded-full border-4 border-amber-50 shadow-2xl mb-6">
//               <h2 className="text-3xl md:text-4xl font-bold text-amber-50">
//                 Choose Your Rishi Family
//               </h2>
//             </div>
//             <p className="text-xl text-amber-100 max-w-3xl mx-auto font-medium">
//               Select one of the six great Rishi families who composed the Rigveda
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
//             {rishiFamilies.map((family) => (
//               <button
//                 key={family.id}
//                 onClick={() => handleFamilyClick(family)}
//                 className="group relative transition-all duration-300 hover:scale-105"
//               >
//                 <div className="relative rounded-full aspect-square overflow-hidden border-4 border-amber-600 shadow-xl hover:shadow-2xl hover:border-yellow-500 transition-all duration-300">
//                   <div className="absolute inset-0 bg-gradient-to-br from-amber-700 to-yellow-900 group-hover:from-amber-600 group-hover:to-yellow-800 transition-all duration-300">
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <span className="text-amber-100 text-xs font-semibold">Image Placeholder</span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="mt-4 text-center">
//                   <h3 className="text-xl md:text-2xl font-bold text-amber-50 mb-1">{family.name}</h3>
//                   <p className="text-sm text-amber-200">Founder: {family.founder}</p>
//                   <div className="mt-2">
//                     <span className="inline-block px-3 py-1 bg-amber-700 text-amber-100 rounded-full text-xs font-bold border-2 border-amber-500">
//                       Mandala {family.mandala}
//                     </span>
//                   </div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>

//         {viewingFamily && (
//           <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
//             <div className="max-w-3xl w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 md:p-10 relative border-4 border-amber-700 max-h-[90vh] overflow-y-auto">
//               <button
//                 onClick={() => setViewingFamily(null)}
//                 className="absolute top-4 right-4 p-2 bg-amber-700 hover:bg-amber-800 text-amber-50 rounded-full transition-colors duration-200"
//               >
//                 <X className="w-6 h-6" />
//               </button>

//               <div className="text-center mb-6">
//                 <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-700 to-yellow-900 border-4 border-amber-600 flex items-center justify-center">
//                   <span className="text-amber-100 text-xs font-semibold">Image</span>
//                 </div>
//                 <h3 className="text-3xl font-bold text-amber-900 mb-2">{viewingFamily.name}</h3>
//                 <p className="text-lg text-amber-700 mb-2">Founded by {viewingFamily.founder}</p>
//                 <span className="inline-block px-4 py-2 bg-amber-700 text-amber-100 rounded-full font-bold border-2 border-amber-600">
//                   Mandala {viewingFamily.mandala}
//                 </span>
//               </div>

//               <div className="space-y-6 mb-6">
//                 <div className="p-5 bg-amber-100 rounded-2xl border-2 border-amber-600">
//                   <h4 className="font-bold text-amber-900 mb-2 text-lg">Description:</h4>
//                   <p className="text-amber-800 leading-relaxed">{viewingFamily.description}</p>
//                 </div>

//                 <div className="p-5 bg-yellow-100 rounded-2xl border-2 border-yellow-600">
//                   <h4 className="font-bold text-yellow-900 mb-2 text-lg">Characteristics:</h4>
//                   <p className="text-yellow-800 leading-relaxed">{viewingFamily.characteristics}</p>
//                 </div>

//                 <div className="p-5 bg-orange-100 rounded-2xl border-2 border-orange-600">
//                   <h4 className="font-bold text-orange-900 mb-2 text-lg">Specialty:</h4>
//                   <p className="text-orange-800 leading-relaxed">{viewingFamily.specialty}</p>
//                 </div>

//                 <div className="p-5 bg-amber-100 rounded-2xl border-2 border-amber-600">
//                   <h4 className="font-bold text-amber-900 mb-2 text-lg">Famous Contributions:</h4>
//                   <ul className="space-y-2">
//                     {viewingFamily.famous_hymns.map((hymn, index) => (
//                       <li key={index} className="text-amber-800 leading-relaxed flex items-start">
//                         <span className="text-amber-600 mr-2">•</span>
//                         <span>{hymn}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               <button
//                 onClick={handleFamilyConfirm}
//                 className="w-full py-4 bg-gradient-to-r from-yellow-600 to-amber-700 text-amber-50 rounded-full font-bold text-lg hover:from-yellow-700 hover:to-amber-800 transition-all duration-300 shadow-xl hover:shadow-2xl"
//               >
//                 Select {viewingFamily.name}
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   }

//   if (step === 'question' && selectedFamily) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 flex items-center justify-center p-4">
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

//         <div className="max-w-4xl w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 md:p-12 relative border-4 border-amber-700">
//           <div className="text-center mb-8">
//             <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-700 to-yellow-900 border-4 border-amber-600 flex items-center justify-center shadow-xl">
//               <span className="text-amber-100 text-sm font-semibold">Image</span>
//             </div>
//             <h2 className="text-4xl font-bold text-amber-900 mb-3">
//               {selectedFamily.name}
//             </h2>
//             <p className="text-xl text-amber-700 mb-3">Founded by {selectedFamily.founder}</p>
//             <span className="inline-block px-5 py-2 bg-amber-700 text-amber-100 rounded-full font-bold border-2 border-amber-600">
//               Mandala {selectedFamily.mandala}
//             </span>
//           </div>

//           <div className="mb-8 p-6 bg-amber-100 rounded-2xl border-2 border-amber-600">
//             <h3 className="text-2xl font-bold text-amber-900 mb-4">Family Background</h3>
//             <p className="text-amber-800 leading-relaxed mb-4">{selectedFamily.description}</p>

//             <div className="mb-4">
//               <h4 className="font-bold text-amber-900 mb-2">Characteristics:</h4>
//               <p className="text-amber-800">{selectedFamily.characteristics}</p>
//             </div>

//             <div>
//               <h4 className="font-bold text-amber-900 mb-2">Specialty:</h4>
//               <p className="text-amber-800">{selectedFamily.specialty}</p>
//             </div>
//           </div>

//           <div className="mb-8 p-6 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl border-3 border-yellow-600 shadow-lg">
//             <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center">
//               The Question of Worthiness
//             </h3>
//             <p className="text-lg text-amber-800 text-center leading-relaxed mb-6">
//               As a descendant of the {selectedFamily.name}, you carry the weight of sacred knowledge and responsibility. The path of a Rishi is one of dedication, wisdom, and selfless service.
//             </p>
//             <p className="text-2xl font-bold text-amber-900 text-center mb-4">
//               Do you think you are worthy of this position as a Rishi of the {selectedFamily.name}?
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <button
//               onClick={() => handleWorthyResponse(true)}
//               disabled={loading}
//               className="flex items-center justify-center space-x-3 py-5 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 border-2 border-green-900"
              
//             >
//               <CheckCircle className="w-6 h-6" />
//               <span>Yes, I am ready for Pariksha</span>
//             </button>

//             <button
//               onClick={() => handleWorthyResponse(false)}
//               disabled={loading}
//               className="flex items-center justify-center space-x-3 py-5 bg-gradient-to-r from-stone-600 to-slate-700 text-white rounded-full font-bold text-lg hover:from-stone-700 hover:to-slate-800 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 border-2 border-stone-800"
//             >
//               <XCircle className="w-6 h-6" />
//               <span>Not yet, explore more</span>
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

// if (step === 'test' && selectedFamily) {
//     return (
//       <Pariksha 
//         // Pariksha needs a mechanism to signal its completion and result (passed or failed)
//         onComplete={handleParikshaComplete}
//         // You might want to pass the selected family's ID for generating relevant questions
//         rishiFamilyId={selectedFamily.id} 
//       />
//     );
//   }




//   // if (step === 'test' && selectedFamily) {
//   // return ( <Pariksha/>)}


//   // if (step === 'test' && selectedFamily) {
//   //   return (
//   //     <Pariksha 
//   //       onComplete={async (passed) => {
//   //         await supabase
//   //           .from('user_profiles')
//   //           .update({ 
//   //             has_completed_test: true, 
//   //             test_passed: passed,
//   //             test_completion_date: new Date().toISOString()
//   //           })
//   //           .eq('id', userId);
          
//   //         onNavigate('home');
//   //       }}
//   //     />
//   //   );
//  // }

//   return null;
// }
import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, BookOpen, X } from 'lucide-react';
// REMOVE 'useNavigate' if RishiSelection will only use onNavigate prop from App.jsx
// import { useNavigate } from 'react-router-dom'; // <<< REMOVE THIS
import { supabase } from '../lib/supabaseClient';
// REMOVE import of Pariksha here, as App.jsx will render it
// import Pariksha from './Pariksha'; // <<< REMOVE THIS

// Update Page type to match App.jsx if necessary, especially if 'result' is added.
type Page = 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology' | 'rishi-selection' | 'Pariksha' | 'result'; // Add 'Pariksha' and 'result'

interface RishiSelectionProps {
  onNavigate: (page: Page) => void; // Update type to include 'Pariksha' and 'result'
  userId: string;
  onStartPariksha: (familyId: string) => void; // <<< NEW PROP
}

interface RishiFamily {
  id: string;
  name: string;
  founder: string;
  mandala: number;
  description: string;
  characteristics: string;
  famous_hymns: string[];
  specialty: string;
  avatar_image: string;
}

const avatarOptions = [
  { id: 1, name: 'Forest Sage', imageUrl: '/videos/images/Gemini_Generated_Image_pbaoorpbaoorpbao.png' },
  { id: 2, name: 'Royal Disicple', imageUrl: '/videos/images/Gemini_Generated_Image_pivflopivflopivf.png' },
  { id: 3, name: 'Arayani', imageUrl: '/videos/images/Gemini_Generated_Image_rqx62urqx62urqx6.png' },
  { id: 4, name: 'Wandering seeker', imageUrl: '/videos/images/Gemini_Generated_Image_jdjeozjdjeozjdje.png' },
  { id: 5, name: 'Brahmin Kumar', imageUrl: '/videos/images/Gemini_Generated_Image_c688zsc688zsc688.png' },
  { id: 6, name: 'Student of Vedas', imageUrl: '/videos/images/Gemini_Generated_Image_a1cuwwa1cuwwa1cu.png' }
];

// --- CHANGE PROP DESTRUCTURING AND ADD onStartPariksha ---
export default function RishiSelection({ onNavigate, userId, onStartPariksha }: RishiSelectionProps) {
// ------------------------------------------------------------
  // REMOVE useNavigate as we're using onNavigate prop
  // const navigate = useNavigate();
  const [step, setStep] = useState<'avatar' | 'family' | 'question'>('avatar'); // Remove 'test' step
  const [selectedAvatar, setSelectedAvatar] = useState<number | null>(null);
  const [rishiFamilies, setRishiFamilies] = useState<RishiFamily[]>([]);
  const [selectedFamily, setSelectedFamily] = useState<RishiFamily | null>(null);
  const [viewingFamily, setViewingFamily] = useState<RishiFamily | null>(null);
  const [loading, setLoading] = useState(false);
  // REMOVE these states as App.jsx will manage Pariksha directly
  // const [isParikshaStarted, setIsParikshaStarted] = useState(false);
  // const [isParikshaCompleted, setIsParikshaCompleted] = useState(false);

  useEffect(() => {
    fetchRishiFamilies();
    checkExistingProfile();
  }, []);

  const checkExistingProfile = async () => {
    const { data } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (data && data.rishi_family_id && data.has_completed_test) {
      onNavigate('home');
    }
  };

  const fetchRishiFamilies = async () => {
    console.log("Attempting to fetch rishi families...");

    const { data, error } = await supabase
      .from('rishi_families')
      .select('*')
      .order('mandala');

    if (error) {
      console.error('Error fetching rishi families:', error);
    } else {
      setRishiFamilies(data || []);
    }
  };

  const handleAvatarSelect = (id: number) => {
    setSelectedAvatar(id);
  };

  const handleAvatarConfirm = () => {
    if (selectedAvatar) {
      setStep('family');
    }
  };

  const handleFamilyClick = (family: RishiFamily) => {
    setViewingFamily(family);
  };

  const handleFamilyConfirm = () => {
    if (viewingFamily) {
      setSelectedFamily(viewingFamily);
      setViewingFamily(null);
      setStep('question');
    }
  };

  // REMOVE handleStartPariksha as App.jsx will handle it now
  // const handleStartPariksha = () => {
  //   if (selectedFamily) {
  //     setIsParikshaStarted(true);
  //   }
  // };

  // If you still need a home navigation from here, use onNavigate
  // const handleGoHome = () => {
  //   onNavigate('home'); // or 'navigate('/')' if you re-add useNavigate and BrowserRouter
  // };

  // REMOVE handleParikshaComplete as App.jsx now handles it
  // const handleParikshaComplete = async (passed: boolean) => {
  //   console.log(`Test result from parent: ${passed ? 'Passed' : 'Failed'}`);
  //   setIsParikshaStarted(false);
  //   setIsParikshaCompleted(true);
  //   setTimeout(() => navigate('/dashboard'), 3000); // Assuming '/dashboard' corresponds to 'home' or a new page
  // };


  // --- REMOVE THESE CONDITIONAL RENDERS ---
  // if (isParikshaStarted && selectedFamily) { /* ... */ }
  // if (isParikshaCompleted) { /* ... */ }
  // -----------------------------------------


  const handleWorthyResponse = async (isWorthy: boolean) => {
    if (!selectedFamily || selectedAvatar === null) return;

    setLoading(true);

    // Save selected avatar and family ID to user profile
    const { error } = await supabase
      .from('user_profiles')
      .upsert({
        id: userId,
        avatar_url: `avatar_${selectedAvatar}`,
        rishi_family_id: selectedFamily.id,
        has_completed_test: false, // Initially false, will be true after Pariksha completes in App.jsx
        updated_at: new Date().toISOString()
      }, { onConflict: 'id' });

    if (error) {
      console.error('Error saving profile:', error);
      setLoading(false);
      return;
    }

    // Navigate to the appropriate page based on the user's choice
    if (isWorthy) {
      // <<< THE KEY CHANGE HERE: Call the prop to tell App.jsx to render Pariksha
      onStartPariksha(selectedFamily.id);
      // You might want to update the step here if you keep a 'test' step, but it's not strictly necessary
      // as App.jsx will take over the rendering.
      // setStep('test'); // If you want RishiSelection to show nothing when Pariksha is active
    } else {
      onNavigate('home');
    }

    setLoading(false);
  };
  // --- Conditional Renders for Steps ---

  if (step === 'avatar') {
    // ... (Avatar selection UI remains the same)
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        <div className="max-w-5xl w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 md:p-12 relative border-4 border-amber-700">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-gradient-to-br from-yellow-600 to-amber-700 px-8 py-3 rounded-full border-4 border-amber-50 shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-amber-50">Choose Your Avatar</h2>
            </div>
          </div>

          <div className="mt-8 mb-6 text-center">
            <p className="text-lg text-amber-900 font-medium">Select an avatar that represents your spiritual journey</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-10">
            {avatarOptions.map((avatar) => (
              <button
                key={avatar.id}
                onClick={() => handleAvatarSelect(avatar.id)}
                className={`group relative transition-all duration-300 ${
                  selectedAvatar === avatar.id ? 'scale-110' : 'hover:scale-105'
                }`}
              >
                <div className={`relative rounded-full aspect-square overflow-hidden border-4 transition-all duration-300 ${
                  selectedAvatar === avatar.id
                    ? 'border-yellow-600 shadow-2xl ring-4 ring-yellow-400'
                    : 'border-amber-600 shadow-lg hover:border-yellow-500'
                }`}>
                  {avatar.imageUrl ? (
                    <img 
                      src={avatar.imageUrl} 
                      alt={avatar.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-300 ${
                      selectedAvatar === avatar.id
                        ? 'from-yellow-600 to-amber-700'
                        : 'from-amber-700 to-yellow-900 group-hover:from-amber-600 group-hover:to-yellow-800'
                    }`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-amber-100 text-xs font-semibold">Image Placeholder</span>
                      </div>
                    </div>
                  )}
                </div>
                <p className={`mt-3 font-bold text-center transition-colors duration-300 ${
                  selectedAvatar === avatar.id ? 'text-yellow-700' : 'text-amber-800'
                }`}>
                  {avatar.name}
                </p>
              </button>
            ))}
          </div>

          <button
            onClick={handleAvatarConfirm}
            disabled={!selectedAvatar}
            className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${
              selectedAvatar
                ? 'bg-gradient-to-r from-yellow-600 to-amber-700 text-amber-50 hover:from-yellow-700 hover:to-amber-800 shadow-xl hover:shadow-2xl'
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            Continue to Family Selection
          </button>
        </div>
      </div>
    );
  }

  if (step === 'family') {
    // ... (Family selection UI remains the same)
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 py-12 px-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWllbC1ydWxlPSJldmVub2RkIj48ZyBmaWxsPSIiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-br from-yellow-600 to-amber-700 px-10 py-4 rounded-full border-4 border-amber-50 shadow-2xl mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-50">
                Choose Your Rishi Family
              </h2>
            </div>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto font-medium">
              Select one of the six great Rishi families who composed the Rigveda
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {rishiFamilies.map((family) => (
              <button
                key={family.id}
                onClick={() => handleFamilyClick(family)}
                className="group relative transition-all duration-300 hover:scale-105"
              >
                <div className="relative rounded-full aspect-square overflow-hidden border-4 border-amber-600 shadow-xl hover:shadow-2xl hover:border-yellow-500 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-700 to-yellow-900 group-hover:from-amber-600 group-hover:to-yellow-800 transition-all duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img 
                            src={family.avatar_image} // <--- THIS IS THE CRUCIAL PART
                            alt="Family Avatar" 
    // Add any necessary styling classes here, e.g., className="w-24 h-24 object-cover rounded-full"
     />
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-xl md:text-2xl font-bold text-amber-50 mb-1">{family.name}</h3>
                  <p className="text-sm text-amber-200">Founder: {family.founder}</p>
                  <div className="mt-2">
                    <span className="inline-block px-3 py-1 bg-amber-700 text-amber-100 rounded-full text-xs font-bold border-2 border-amber-500">
                      Mandala {family.mandala}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {viewingFamily && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
            <div className="max-w-3xl w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 md:p-10 relative border-4 border-amber-700 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setViewingFamily(null)}
                className="absolute top-4 right-4 p-2 bg-amber-700 hover:bg-amber-800 text-amber-50 rounded-full transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-700 to-yellow-900 border-4 border-amber-600 flex items-center justify-center">
                  
                  {viewingFamily.avatar_image ? ( // Only render <img> if avatar_image exists
            <img 
              src={viewingFamily.avatar_image} 
              alt={`Avatar for ${viewingFamily.name}`} 
              className="w-full h-full rounded-full object-cover" // Ensure it fills the div
            />
          ) : (
            // Optional: Fallback if no image is available
            <span className="text-amber-100 text-xs font-semibold">No Image</span>
          )}
                </div>
                <h3 className="text-3xl font-bold text-amber-900 mb-2">{viewingFamily.name}</h3>
                <p className="text-lg text-amber-700 mb-2">Founded by {viewingFamily.founder}</p>
                <span className="inline-block px-4 py-2 bg-amber-700 text-amber-100 rounded-full font-bold border-2 border-amber-600">
                  Mandala {viewingFamily.mandala}
                </span>
              </div>

              <div className="space-y-6 mb-6">
                <div className="p-5 bg-amber-100 rounded-2xl border-2 border-amber-600">
                  <h4 className="font-bold text-amber-900 mb-2 text-lg">Description:</h4>
                  <p className="text-amber-800 leading-relaxed">{viewingFamily.description}</p>
                </div>

                <div className="p-5 bg-yellow-100 rounded-2xl border-2 border-yellow-600">
                  <h4 className="font-bold text-yellow-900 mb-2 text-lg">Characteristics:</h4>
                  <p className="text-yellow-800 leading-relaxed">{viewingFamily.characteristics}</p>
                </div>

                <div className="p-5 bg-orange-100 rounded-2xl border-2 border-orange-600">
                  <h4 className="font-bold text-orange-900 mb-2 text-lg">Specialty:</h4>
                  <p className="text-orange-800 leading-relaxed">{viewingFamily.specialty}</p>
                </div>

                <div className="p-5 bg-amber-100 rounded-2xl border-2 border-amber-600">
                  <h4 className="font-bold text-amber-900 mb-2 text-lg">Famous Contributions:</h4>
                  <ul className="space-y-2">
                    {viewingFamily.famous_hymns.map((hymn, index) => (
                      <li key={index} className="text-amber-800 leading-relaxed flex items-start">
                        <span className="text-amber-600 mr-2">•</span>
                        <span>{hymn}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={handleFamilyConfirm}
                className="w-full py-4 bg-gradient-to-r from-yellow-600 to-amber-700 text-amber-50 rounded-full font-bold text-lg hover:from-yellow-700 hover:to-amber-800 transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                Select {viewingFamily.name}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (step === 'question' && selectedFamily) {
    // ... (Worthy question UI remains the same)
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        <div className="max-w-4xl w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 md:p-12 relative border-4 border-amber-700">
          <div className="text-center mb-8">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-700 to-yellow-900 border-4 border-amber-600 flex items-center justify-center shadow-xl">
              <span className="text-amber-100 text-sm font-semibold">Image</span>
            </div>
            <h2 className="text-4xl font-bold text-amber-900 mb-3">
              {selectedFamily.name}
            </h2>
            <p className="text-xl text-amber-700 mb-3">Founded by {selectedFamily.founder}</p>
            <span className="inline-block px-5 py-2 bg-amber-700 text-amber-100 rounded-full font-bold border-2 border-amber-600">
              Mandala {selectedFamily.mandala}
            </span>
          </div>

          <div className="mb-8 p-6 bg-amber-100 rounded-2xl border-2 border-amber-600">
            <h3 className="text-2xl font-bold text-amber-900 mb-4">Family Background</h3>
            <p className="text-amber-800 leading-relaxed mb-4">{selectedFamily.description}</p>

            <div className="mb-4">
              <h4 className="font-bold text-amber-900 mb-2">Characteristics:</h4>
              <p className="text-amber-800">{selectedFamily.characteristics}</p>
            </div>

            <div>
              <h4 className="font-bold text-amber-900 mb-2">Specialty:</h4>
              <p className="text-amber-800">{selectedFamily.specialty}</p>
            </div>
          </div>

          <div className="mb-8 p-6 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl border-3 border-yellow-600 shadow-lg">
            <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center">
              The Question of Worthiness
            </h3>
            <p className="text-lg text-amber-800 text-center leading-relaxed mb-6">
              As a descendant of the {selectedFamily.name}, you carry the weight of sacred knowledge and responsibility. The path of a Rishi is one of dedication, wisdom, and selfless service.
            </p>
            <p className="text-2xl font-bold text-amber-900 text-center mb-4">
              Do you think you are worthy of this position as a Rishi of the {selectedFamily.name}?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleWorthyResponse(true)}
              disabled={loading}
              className="flex items-center justify-center space-x-3 py-5 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 border-2 border-green-900"
              
            >
              <CheckCircle className="w-6 h-6" />
              <span>Yes, I am ready for Pariksha</span>
            </button>

            <button
              onClick={() => handleWorthyResponse(false)}
              disabled={loading}
              className="flex items-center justify-center space-x-3 py-5 bg-gradient-to-r from-stone-600 to-slate-700 text-white rounded-full font-bold text-lg hover:from-stone-700 hover:to-slate-800 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 border-2 border-stone-800"
            >
              <XCircle className="w-6 h-6" />
              <span>Not yet, explore more</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}