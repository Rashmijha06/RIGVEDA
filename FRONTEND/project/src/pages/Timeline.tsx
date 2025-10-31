import { useState } from 'react';
import { Home, Clock, Info } from 'lucide-react';

interface TimelineProps {
  onNavigate: (page: 'home' | 'game' | 'explore' | 'profile' | 'timeline') => void;
}

interface TimelineEvent {
  period: string;
  title: string;
  description: string;
  color: string;
}

interface TimelineVersion {
  id: string;
  name: string;
  description: string;
  events: TimelineEvent[];
}

const timelines: TimelineVersion[] = [
  {
    id: 'traditional',
    name: 'Traditional/Puranic Timeline',
    description: 'Based on traditional Hindu texts and Puranic chronology',
    events: [
      {
        period: '7000-3000 BCE',
        title: 'Vedic Period (Traditional Dating)',
        description: 'Composition of the Rigveda and other Vedic texts. Rishis compose hymns. Vedic civilization flourishes along the Sarasvati River.',
        color: 'from-amber-500 to-orange-500'
      },
      {
        period: '3102 BCE',
        title: 'Mahabharata War & Start of Kali Yuga',
        description: 'The great Kurukshetra war. Lord Krishna delivers the Bhagavad Gita. Beginning of Kali Yuga according to Puranic tradition.',
        color: 'from-red-500 to-pink-500'
      },
      {
        period: '3000-2000 BCE',
        title: 'Late Vedic Period',
        description: 'Composition of Brahmanas, Aranyakas, and early Upanishads. Development of Vedic philosophy and ritualism.',
        color: 'from-orange-500 to-red-500'
      },
      {
        period: '1500-500 BCE',
        title: 'Later Upanishadic Period',
        description: 'Development of Vedanta philosophy. Composition of principal Upanishads and early Sutras.',
        color: 'from-yellow-500 to-orange-500'
      },
      {
        period: '599-527 BCE',
        title: 'Mahavira & Jainism',
        description: 'Life of Mahavira, the 24th Tirthankara. Revival and systematization of Jain teachings.',
        color: 'from-green-500 to-teal-500'
      },
      {
        period: '563-483 BCE',
        title: 'Buddha & Buddhism',
        description: 'Life of Gautama Buddha. Foundation of Buddhist philosophy and Sangha.',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        period: '326 BCE',
        title: 'Alexander\'s Invasion',
        description: 'Alexander the Great reaches India. Battle with King Porus. Greek influence begins.',
        color: 'from-gray-500 to-slate-500'
      },
      {
        period: '322-185 BCE',
        title: 'Maurya Empire',
        description: 'Chandragupta Maurya founds the empire. Ashoka\'s reign and spread of Buddhism. Arthashastra composed.',
        color: 'from-purple-500 to-violet-500'
      },
      {
        period: '320-550 CE',
        title: 'Gupta Empire - Golden Age',
        description: 'Classical age of Sanskrit literature, art, and science. Kalidasa, Aryabhata. Hindu renaissance.',
        color: 'from-yellow-400 to-amber-400'
      },
      {
        period: '712-1526 CE',
        title: 'Medieval Period - Islamic Sultanates',
        description: 'Delhi Sultanate and regional kingdoms. Bhakti and Sufi movements. Cultural synthesis.',
        color: 'from-teal-500 to-cyan-500'
      },
      {
        period: '1526-1857 CE',
        title: 'Mughal Empire',
        description: 'Babur to Aurangzeb. Taj Mahal built. Height of Indo-Islamic culture and architecture.',
        color: 'from-rose-500 to-pink-500'
      },
      {
        period: '1858-1947 CE',
        title: 'British Colonial Period',
        description: 'British Raj established. Independence movement. Gandhi, Nehru, and freedom struggle.',
        color: 'from-slate-600 to-gray-600'
      },
      {
        period: '1947-Present',
        title: 'Independent India',
        description: 'Republic of India established. Modern democratic nation. Economic and technological development.',
        color: 'from-orange-600 to-green-600'
      }
    ]
  },
  {
    id: 'archaeological',
    name: 'Archaeological/Academic Timeline',
    description: 'Based on archaeological evidence and academic research',
    events: [
      {
        period: '7000-3300 BCE',
        title: 'Mehrgarh & Neolithic Period',
        description: 'Early agricultural settlements in northwestern South Asia. Beginning of the Indus Valley cultural tradition.',
        color: 'from-stone-500 to-gray-500'
      },
      {
        period: '3300-1300 BCE',
        title: 'Indus Valley Civilization',
        description: 'Harappa, Mohenjo-daro, and other urban centers. Advanced urban planning, drainage systems, and trade networks.',
        color: 'from-cyan-500 to-blue-500'
      },
      {
        period: '1900-1300 BCE',
        title: 'Late Harappan Period',
        description: 'Decline of major urban centers. Migration and cultural transformation. Climate changes affect the region.',
        color: 'from-blue-400 to-slate-400'
      },
      {
        period: '1500-1200 BCE',
        title: 'Rigvedic Period (Academic Dating)',
        description: 'Composition of the Rigveda. Indo-Aryan cultural presence. Transition to Vedic society.',
        color: 'from-amber-500 to-orange-500'
      },
      {
        period: '1200-600 BCE',
        title: 'Later Vedic Period',
        description: 'Painted Grey Ware culture. Composition of later Vedas, Brahmanas, and Upanishads. Expansion into Gangetic plains.',
        color: 'from-orange-500 to-red-500'
      },
      {
        period: '600-321 BCE',
        title: 'Second Urbanization & Mahajanapadas',
        description: '16 great kingdoms. Rise of Buddhism and Jainism. Northern Black Polished Ware culture. Persian and Greek contacts.',
        color: 'from-purple-500 to-pink-500'
      },
      {
        period: '322-185 BCE',
        title: 'Maurya Empire',
        description: 'First pan-Indian empire. Ashoka\'s edicts. Buddhist art and architecture flourish.',
        color: 'from-violet-500 to-purple-500'
      },
      {
        period: '200 BCE-300 CE',
        title: 'Post-Mauryan Period',
        description: 'Shunga, Satavahana, and Kushan dynasties. Gandhara art. Buddhist sites expand.',
        color: 'from-indigo-500 to-blue-500'
      },
      {
        period: '320-550 CE',
        title: 'Gupta Empire',
        description: 'Classical period. Advances in mathematics, astronomy. Sanskrit literature flourishes. Hindu temple architecture develops.',
        color: 'from-yellow-400 to-amber-400'
      },
      {
        period: '550-1200 CE',
        title: 'Early Medieval Period',
        description: 'Regional kingdoms. Chola, Pallava, Rashtrakuta dynasties. Bhakti movement begins. Temple construction peaks.',
        color: 'from-red-500 to-orange-500'
      },
      {
        period: '1206-1526 CE',
        title: 'Delhi Sultanate',
        description: 'Islamic rule in North India. Indo-Islamic architecture. Sufi and Bhakti synthesis.',
        color: 'from-teal-500 to-emerald-500'
      },
      {
        period: '1526-1857 CE',
        title: 'Mughal Period',
        description: 'Mughal Empire dominates. Indo-Persian culture. Major architectural monuments.',
        color: 'from-rose-500 to-pink-500'
      },
      {
        period: '1757-1947 CE',
        title: 'Colonial Period',
        description: 'British East India Company to British Crown rule. Social reform movements. Independence struggle.',
        color: 'from-slate-600 to-gray-600'
      },
      {
        period: '1947-Present',
        title: 'Modern India',
        description: 'Independent Republic. Green Revolution. Economic liberalization. IT and space programs.',
        color: 'from-orange-600 to-green-600'
      }
    ]
  },
  {
    id: 'alternative',
    name: 'Indigenous Scholarly Timeline',
    description: 'Based on astronomical references and indigenous Indian scholarship',
    events: [
      {
        period: '10000-8000 BCE',
        title: 'Pre-Vedic Period',
        description: 'Ancient Indian civilization based on astronomical calculations. Early settlements and cultural development.',
        color: 'from-stone-600 to-gray-600'
      },
      {
        period: '8000-5000 BCE',
        title: 'Early Vedic Period',
        description: 'Composition of Rigveda based on astronomical dating. Sarasvati River civilization at its peak.',
        color: 'from-amber-600 to-orange-600'
      },
      {
        period: '5000-3000 BCE',
        title: 'Mature Vedic Period',
        description: 'Composition of other Vedas. Advanced astronomical observations. Sophisticated urban culture.',
        color: 'from-orange-500 to-red-500'
      },
      {
        period: '3300-1900 BCE',
        title: 'Sarasvati-Sindhu Civilization',
        description: 'Indus-Sarasvati civilization as Vedic culture. Integration of archaeological and textual evidence.',
        color: 'from-cyan-500 to-blue-500'
      },
      {
        period: '3102 BCE',
        title: 'Mahabharata War',
        description: 'Kurukshetra war based on astronomical dating. Start of Kali Yuga.',
        color: 'from-red-600 to-pink-600'
      },
      {
        period: '3000-2000 BCE',
        title: 'Late Vedic Literature',
        description: 'Brahmanas, Aranyakas, Upanishads. Development of philosophical schools.',
        color: 'from-yellow-500 to-amber-500'
      },
      {
        period: '1900-1500 BCE',
        title: 'Aryan Period',
        description: ' Expansion of Aryan culture.',
        color: 'from-emerald-500 to-green-500'
      },
      {
        period: '1500-500 BCE',
        title: 'Epic & Sutra Period',
        description: 'Composition of epics and philosophical sutras. Development of darshanas (philosophical schools).',
        color: 'from-purple-500 to-violet-500'
      },
      {
        period: '600-300 BCE',
        title: 'Buddha & Mahavira Era',
        description: 'Buddhist and Jain movements. Mahajanapadas period. Cultural and religious diversity.',
        color: 'from-blue-500 to-indigo-500'
      },
      {
        period: '322 BCE-550 CE',
        title: 'Imperial Dynasties',
        description: 'Maurya and Gupta empires. Golden age of Sanskrit literature, science, and mathematics.',
        color: 'from-yellow-400 to-gold-400'
      },
      {
        period: '550-1200 CE',
        title: 'Classical Hindu Period',
        description: 'Regional kingdoms. Temple architecture. Bhakti saints. Classical Indian civilization at peak.',
        color: 'from-orange-500 to-red-500'
      },
      {
        period: '1200-1757 CE',
        title: 'Medieval & Islamic Period',
        description: 'Islamic sultanates and Mughal rule. Cultural synthesis. Resistance and adaptation.',
        color: 'from-teal-600 to-cyan-600'
      },
      {
        period: '1757-1947 CE',
        title: 'Colonial Period',
        description: 'British colonialism. Indian Renaissance. Freedom movement.',
        color: 'from-slate-600 to-gray-600'
      },
      {
        period: '1947-Present',
        title: 'Independent India',
        description: 'Modern democratic republic. Reclaiming and reinterpreting indigenous history.',
        color: 'from-orange-600 to-green-600'
      }
    ]
  }
];

export default function Timeline({ onNavigate }: TimelineProps) {
  const [selectedTimeline, setSelectedTimeline] = useState<TimelineVersion>(timelines[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Clock className="w-8 h-8 text-orange-600" />
              <h1 className="text-2xl font-bold text-gray-900">Indian History Timeline</h1>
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
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-8 flex items-start space-x-4">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-blue-900 mb-2">Multiple Perspectives on Indian History</h3>
            <p className="text-blue-800 leading-relaxed">
              Indian history timelines are subject to scholarly debate. Different dating systems exist based on
              archaeological evidence, astronomical calculations in texts, and traditional accounts. Select a timeline
              below to explore different scholarly perspectives on the chronology of Indian civilization.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {timelines.map((timeline) => (
            <button
              key={timeline.id}
              onClick={() => setSelectedTimeline(timeline)}
              className={`p-6 rounded-xl transition-all duration-300 text-left ${
                selectedTimeline.id === timeline.id
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-xl scale-105'
                  : 'bg-white text-gray-900 hover:shadow-lg hover:scale-102'
              }`}
            >
              <h3 className={`text-lg font-bold mb-2 ${
                selectedTimeline.id === timeline.id ? 'text-white' : 'text-gray-900'
              }`}>
                {timeline.name}
              </h3>
              <p className={`text-sm ${
                selectedTimeline.id === timeline.id ? 'text-orange-100' : 'text-gray-600'
              }`}>
                {timeline.description}
              </p>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            {selectedTimeline.name}
          </h2>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-red-500 to-pink-500"></div>

            <div className="space-y-8">
              {selectedTimeline.events.map((event, index) => (
                <div key={index} className="relative pl-20">
                  <div className="absolute left-4 top-6 w-9 h-9 rounded-full bg-white border-4 border-orange-500 shadow-lg"></div>

                  <div className={`bg-gradient-to-r ${event.color} p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h3 className="text-2xl font-bold text-white mb-2 md:mb-0">
                        {event.title}
                      </h3>
                      <span className="text-white/90 font-semibold bg-white/20 px-4 py-1 rounded-full text-sm whitespace-nowrap">
                        {event.period}
                      </span>
                    </div>
                    <p className="text-white/95 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
          <h3 className="font-bold text-amber-900 mb-3 text-lg">Note on Dating Systems</h3>
          <p className="text-amber-800 leading-relaxed mb-3">
            The dating of ancient Indian history varies significantly based on the methodology used:
          </p>
          <ul className="list-disc list-inside space-y-2 text-amber-800">
            <li><strong>Traditional/Puranic:</strong> Based on genealogies and Puranic texts, often yielding earlier dates</li>
            <li><strong>Archaeological:</strong> Based on radiocarbon dating, stratigraphy, and material evidence</li>
            <li><strong>Astronomical:</strong> Based on planetary positions and celestial events mentioned in texts</li>
            <li><strong>Linguistic:</strong> Based on language evolution and comparative philology</li>
          </ul>
          <p className="text-amber-800 leading-relaxed mt-3">
            Scholars continue to research and debate these chronologies, making Indian history a field of ongoing discovery.
          </p>
        </div>
      </main>
    </div>
  );
}
