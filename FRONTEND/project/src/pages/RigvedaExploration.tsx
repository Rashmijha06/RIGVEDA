import { useState } from 'react';
import { Home, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

interface RigvedaExplorationProps {
  onNavigate: (page: 'home' | 'game' | 'explore' | 'profile') => void;
}

interface Hymn {
  id: number;
  mandala: number;
  sukta: number;
  title: string;
  deity: string;
  rishi: string;
  verses: {
    number: number;
    sanskrit: string;
    transliteration: string;
    translation: string;
  }[];
}

const hymns: Hymn[] = [
  {
    id: 1,
    mandala: 1,
    sukta: 1,
    title: "Hymn to Agni",
    deity: "Agni",
    rishi: "Madhucchandas Vaishvamitra",
    verses: [
      {
        number: 1,
        sanskrit: "अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् । होतारं रत्नधातमम् ॥",
        transliteration: "agnim īḷe purohitaṃ yajñasya devam ṛtvijam | hotāraṃ ratnadhātamam ||",
        translation: "I praise Agni, the household priest, the divine minister of sacrifice, the invoker who bestows the greatest treasures."
        
      },
      {
        number: 2,
        sanskrit: "अग्निः पूर्वेभिरृषिभिरीड्यो नूतनैरुत । स देवाँ एह वक्षति ॥",
        transliteration: "agniḥ pūrvebhir ṛṣibhir īḍyo nūtanair uta | sa devām̐ eha vakṣati ||",
        translation: "Agni is worthy of praise by the ancient seers and by the present ones. May he bring the gods here."
      }
    ]
  },
  {
    id: 2,
    mandala: 1,
    sukta: 32,
    title: "The Slaying of Vritra",
    deity: "Indra",
    rishi: "Hiranyastupa Angirasa",
    verses: [
      {
        number: 1,
        sanskrit: "इन्द्रस्य नु वीर्याणि प्र वोचं यानि चकार प्रथमानि वज्री । अहन्नहिमन्वपस्ततर्द प्र वक्षणा अभिनत्पर्वतानाम् ॥",
        transliteration: "indrasya nu vīryāṇi pra vocaṃ yāni cakāra prathamāni vajrī | ahann ahim anv apas tatarda pra vakṣaṇā abhinat parvatānām ||",
        translation: "Now I shall proclaim the heroic deeds of Indra, which the wielder of the vajra accomplished first. He slew the dragon, released the waters, and split open the bellies of mountains."
      },
      {
        number: 2,
        sanskrit: "अहन्नहिं पर्वते शिश्रियाणं त्वष्टास्मै वज्रं स्वर्यं ततक्ष । वाश्रा इव धेनवः स्यन्दमानाः अञ्जः समुद्रमव जग्मुरापः ॥",
        transliteration: "ahann ahiṃ parvate śiśriyāṇaṃ tvaṣṭāsmai vajraṃ svaryaṃ tatakṣa | vāśrā iva dhenavaḥ syandamānāḥ añjaḥ samudram ava jagmur āpaḥ ||",
        translation: "He slew the dragon who lay upon the mountain; Tvashtar fashioned the resounding vajra for him. Like lowing cows, the flowing waters rushed straight down to the sea."
      }
    ]
  },
  {
    id: 3,
    mandala: 10,
    sukta: 129,
    title: "Hymn of Creation (Nasadiya Sukta)",
    deity: "Unknown",
    rishi: "Prajapati Parameshthin",
    verses: [
      {
        number: 1,
        sanskrit: "नासदासीन्नो सदासीत्तदानीं नासीद्रजो नो व्योमा परो यत् । किमावरीवः कुह कस्य शर्मन्नम्भः किमासीद्गहनं गभीरम् ॥",
        transliteration: "nāsad āsīn no sad āsīt tadānīṃ nāsīd rajo no vyomā paro yat | kim āvarīvaḥ kuha kasya śarmann ambhaḥ kim āsīd ghanaṃ gabhīram ||",
        translation: "Then even non-existence was not there, nor existence. There was no air, nor the heavens beyond it. What covered it? Where was it? In whose keeping? Was there then cosmic water, in depths unfathomed?"
      },
      {
        number: 2,
        sanskrit: "न मृत्युरासीदमृतं न तर्हि न रात्र्या अह्न आसीत्प्रकेतः । आनीदवातं स्वधया तदेकं तस्माद्धान्यन्न परः किं चनास ॥",
        transliteration: "na mṛtyur āsīd amṛtaṃ na tarhi na rātryā ahna āsīt praketaḥ | ānīd avātaṃ svadhayā tad ekaṃ tasmād dhānyan na paraḥ kiṃ canāsa ||",
        translation: "Then even death was not, nor was there immortality. There was no distinguishing sign of night or day. That one breathed, windless, by its own impulse. Other than that there was nothing beyond."
      },
      {
        number: 3,
        sanskrit: "तम आसीत् परो मयि देवो नित्यः सृष्टोऽसि दैवमध्यमाहुः । यदासीत्तमस्स्वप्नसदृशं तमसः परं निरविन्दम् ॥",
        transliteration: "tama āsīt paro mayi devo nityaḥ sṛṣṭo 'si daivam adhyam āhuḥ | yad āsīt tamas svapnasadṛśaṃ tamasaḥ paraṃ niravindam ||",
        translation: "In the beginning there was only darkness wrapped in darkness. All this was water. That which became the universe was born of heat. Desire came upon that, which was the first seed of mind."
      }

    ]
  }
];

export default function RigvedaExploration({ onNavigate }: RigvedaExplorationProps) {
  const [selectedHymn, setSelectedHymn] = useState<Hymn | null>(null);
  const [expandedVerses, setExpandedVerses] = useState<Set<number>>(new Set());

  const toggleVerse = (verseNumber: number) => {
    const newExpanded = new Set(expandedVerses);
    if (newExpanded.has(verseNumber)) {
      newExpanded.delete(verseNumber);
    } else {
      newExpanded.add(verseNumber);
    }
    setExpandedVerses(newExpanded);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-8 h-8 text-orange-600" />
              <h1 className="text-2xl font-bold text-gray-900">Rigveda Exploration</h1>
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
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Hymn Collection</h2>
              <div className="space-y-3">
                {hymns.map((hymn) => (
                  <button
                    key={hymn.id}
                    onClick={() => {
                      setSelectedHymn(hymn);
                      setExpandedVerses(new Set());
                    }}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                      selectedHymn?.id === hymn.id
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="font-semibold mb-1">{hymn.title}</div>
                    <div className={`text-sm ${selectedHymn?.id === hymn.id ? 'text-orange-100' : 'text-gray-600'}`}>
                      Mandala {hymn.mandala}, Sukta {hymn.sukta}
                    </div>
                    <div className={`text-sm ${selectedHymn?.id === hymn.id ? 'text-orange-100' : 'text-gray-600'}`}>
                      Deity: {hymn.deity}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedHymn ? (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedHymn.title}</h2>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Mandala: </span>
                      <span className="font-semibold text-gray-900">{selectedHymn.mandala}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Sukta: </span>
                      <span className="font-semibold text-gray-900">{selectedHymn.sukta}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Deity: </span>
                      <span className="font-semibold text-gray-900">{selectedHymn.deity}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Rishi: </span>
                      <span className="font-semibold text-gray-900">{selectedHymn.rishi}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {selectedHymn.verses.map((verse) => (
                    <div key={verse.number} className="border-l-4 border-orange-500 pl-6 py-4 bg-gradient-to-r from-orange-50 to-transparent rounded-r-xl">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Verse {verse.number}</h3>
                        <button
                          onClick={() => toggleVerse(verse.number)}
                          className="text-orange-600 hover:text-orange-700 transition-colors"
                        >
                          {expandedVerses.has(verse.number) ? (
                            <ChevronUp className="w-6 h-6" />
                          ) : (
                            <ChevronDown className="w-6 h-6" />
                          )}
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Sanskrit</h4>
                          <p className="text-2xl text-gray-900 leading-relaxed font-serif">{verse.sanskrit}</p>
                        </div>

                        {expandedVerses.has(verse.number) && (
                          <>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Transliteration</h4>
                              <p className="text-lg text-gray-800 leading-relaxed italic">{verse.transliteration}</p>
                            </div>
                          </>
                        )}

                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Translation</h4>
                          <p className="text-base text-gray-900 leading-relaxed">{verse.translation}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <BookOpen className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Select a Hymn</h2>
                <p className="text-gray-600">Choose a hymn from the collection to explore its verses and translations</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
