import { useState } from 'react';
import { Home, Sparkles, ArrowLeftRight } from 'lucide-react';

interface MythologyComparisonProps {
  onNavigate: (page: 'home' | 'game' | 'explore' | 'profile' | 'timeline' | 'mythology') => void;
}

interface Comparison {
  id: string;
  category: string;
  greek: {
    title: string;
    description: string;
    examples: string[];
  };
  indian: {
    title: string;
    description: string;
    examples: string[];
  };
  similarities: string[];
  differences: string[];
}

const comparisons: Comparison[] = [
  {
    id: 'pantheon',
    category: 'Divine Pantheon Structure',
    greek: {
      title: 'Olympian Gods',
      description: 'Twelve major deities ruling from Mount Olympus, led by Zeus. Each god has specific domains and human-like personalities with flaws.',
      examples: [
        'Zeus - King of gods, sky and thunder',
        'Poseidon - God of seas and earthquakes',
        'Athena - Goddess of wisdom and warfare',
        'Apollo - God of sun, music, and prophecy'
      ]
    },
    indian: {
      title: 'Vedic Devas and Trimurti',
      description: 'Numerous deities representing natural forces and cosmic principles. Later evolved into the Trimurti concept of three supreme functions.',
      examples: [
        'Indra - King of gods, thunder and rain',
        'Varuna - God of cosmic order and waters',
        'Brahma - Creator god',
        'Vishnu - Preserver god',
        'Shiva - Destroyer and transformer'
      ]
    },
    similarities: [
      'Hierarchical structure with a king of gods',
      'Personification of natural phenomena',
      'Gods with specific domains and powers',
      'Divine beings with complex relationships'
    ],
    differences: [
      'Greek gods are more anthropomorphic with human flaws',
      'Indian deities often represent cosmic principles and dharma',
      'Greek pantheon is fixed at twelve Olympians',
      'Indian tradition has countless deities across different texts',
      'Concept of avatars (incarnations) unique to Indian tradition'
    ]
  },
  {
    id: 'creation',
    category: 'Creation Myths',
    greek: {
      title: 'Chaos and Titans',
      description: 'Universe emerged from primordial Chaos. Gaia (Earth) gave birth to Uranus (Sky), leading to generations of Titans before the Olympians.',
      examples: [
        'Chaos as the primordial void',
        'Gaia and Uranus as first generation',
        'Kronos overthrowing Uranus',
        'Zeus overthrowing Kronos'
      ]
    },
    indian: {
      title: 'Cosmic Egg and Philosophical Inquiry',
      description: 'Multiple creation narratives including Hiranyagarbha (golden womb) and philosophical questioning of existence itself in the Nasadiya Sukta.',
      examples: [
        'Hiranyagarbha - cosmic golden egg',
        'Purusha Sukta - cosmic being sacrificed',
        'Nasadiya Sukta - questioning creation',
        'Brahma emerging from lotus of Vishnu'
      ]
    },
    similarities: [
      'Universe emerged from primordial state',
      'Generational succession of divine beings',
      'Cosmic order established after initial chaos',
      'Multiple versions of creation stories'
    ],
    differences: [
      'Greek creation is more linear and narrative-driven',
      'Indian tradition includes philosophical skepticism about creation',
      'Greek myth emphasizes succession through conflict',
      'Indian texts present cyclical creation and dissolution',
      'Nasadiya Sukta uniquely questions if gods know how creation happened'
    ]
  },
  {
    id: 'heroes',
    category: 'Epic Heroes',
    greek: {
      title: 'Demigods and Mortal Heroes',
      description: 'Half-divine heroes born from unions of gods and mortals, undertaking great quests and facing tragic fates.',
      examples: [
        'Hercules - Son of Zeus, twelve labors',
        'Perseus - Slayer of Medusa',
        'Achilles - Greatest warrior, vulnerable heel',
        'Odysseus - Cunning hero of the Odyssey'
      ]
    },
    indian: {
      title: 'Avatars and Righteous Warriors',
      description: 'Divine incarnations and noble warriors upholding dharma, often with direct divine lineage or blessings.',
      examples: [
        'Rama - Avatar of Vishnu, ideal king',
        'Krishna - Avatar of Vishnu, divine guide',
        'Arjuna - Greatest archer, Krishna\'s disciple',
        'Hanuman - Devotee with divine powers'
      ]
    },
    similarities: [
      'Heroes with superhuman abilities',
      'Quests and epic journeys',
      'Battles with demons and monsters',
      'Complex moral dilemmas and choices'
    ],
    differences: [
      'Greek heroes are often tragic with fatal flaws',
      'Indian heroes embody dharma and righteousness',
      'Greek heroes are demigods (half-mortal)',
      'Indian heroes are often full divine avatars or blessed mortals',
      'Indian epics emphasize moral and spiritual teachings more explicitly'
    ]
  },
  {
    id: 'underworld',
    category: 'Afterlife and Underworld',
    greek: {
      title: 'Hades and the Underworld',
      description: 'Dark realm ruled by Hades where all souls go after death, divided into regions based on life lived.',
      examples: [
        'River Styx - boundary of underworld',
        'Charon - ferryman of souls',
        'Elysian Fields - paradise for heroes',
        'Tartarus - punishment for the wicked'
      ]
    },
    indian: {
      title: 'Karma, Rebirth, and Multiple Realms',
      description: 'Complex system of karma and reincarnation with multiple heavenly and hellish realms, ultimately seeking moksha (liberation).',
      examples: [
        'Yama - God of death and dharma',
        'Svarga - temporary heaven realm',
        'Naraka - temporary hell realms',
        'Samsara - cycle of rebirth',
        'Moksha - liberation from cycle'
      ]
    },
    similarities: [
      'Concept of judgment after death',
      'Different realms for different types of souls',
      'Ferryman/guide figure (Charon/Yama\'s messengers)',
      'Rewards and punishments based on earthly deeds'
    ],
    differences: [
      'Greek afterlife is generally permanent',
      'Indian system involves reincarnation and rebirth',
      'Greek underworld is a single realm with sections',
      'Indian cosmology has multiple temporary heavens and hells',
      'Indian tradition offers ultimate liberation (moksha)',
      'Karma is central to Indian afterlife concept'
    ]
  },
  {
    id: 'weapons',
    category: 'Divine Weapons',
    greek: {
      title: 'Forged by Gods',
      description: 'Powerful weapons crafted by divine smiths, often with single specific powers.',
      examples: [
        'Zeus\'s Lightning Bolt - thunderbolt weapon',
        'Poseidon\'s Trident - control over seas',
        'Hades\'s Helm - invisibility',
        'Aegis - Zeus\'s shield'
      ]
    },
    indian: {
      title: 'Celestial Astras',
      description: 'Divine weapons invoked through mantras, each with specific powers and often requiring divine permission to use.',
      examples: [
        'Vajra - Indra\'s thunderbolt, indestructible',
        'Brahmastra - weapon of total destruction',
        'Sudarshana Chakra - Vishnu\'s discus',
        'Trishula - Shiva\'s trident',
        'Pashupatastra - Shiva\'s most powerful weapon'
      ]
    },
    similarities: [
      'Weapons with supernatural powers',
      'Associated with specific deities',
      'Capable of massive destruction',
      'Often decisive in mythological battles'
    ],
    differences: [
      'Greek weapons are physical objects',
      'Indian astras are invoked through mantras/knowledge',
      'Greek weapons can be stolen or borrowed physically',
      'Indian astras require spiritual worthiness and training',
      'Indian weapons often have moral restrictions on use'
    ]
  },
  {
    id: 'floods',
    category: 'Great Flood Myths',
    greek: {
      title: 'Deucalion\'s Flood',
      description: 'Zeus floods the earth to destroy corrupt humanity. Deucalion and Pyrrha survive in a chest and repopulate earth.',
      examples: [
        'Zeus\'s anger at human corruption',
        'Deucalion builds a chest (ark)',
        'Nine days and nights of rain',
        'Repopulation by throwing stones'
      ]
    },
    indian: {
      title: 'Matsya Avatar and Manu',
      description: 'Vishnu as Matsya (fish) warns Manu of coming deluge. Manu builds a boat and preserves life and Vedic knowledge.',
      examples: [
        'Matsya (fish) warns Manu',
        'Great flood destroys the world',
        'Boat tied to Matsya\'s horn',
        'Preservation of Vedas and seeds',
        'Manu becomes progenitor of new humanity'
      ]
    },
    similarities: [
      'Divine decision to flood the world',
      'One righteous man chosen to survive',
      'Building of vessel for survival',
      'Repopulation after flood',
      'Preservation of knowledge/species'
    ],
    differences: [
      'Greek version emphasizes divine punishment',
      'Indian version emphasizes preservation and renewal',
      'Greek survivors throw stones to create people',
      'Indian survivor preserves seeds and sacred texts',
      'Matsya actively guides the boat, more helpful than Greek gods'
    ]
  },
  {
    id: 'warfare',
    category: 'Epic Warfare',
    greek: {
      title: 'Trojan War',
      description: 'Ten-year siege of Troy sparked by the abduction of Helen. Gods take sides and intervene directly.',
      examples: [
        'Sparked by Paris\'s judgment',
        'Achilles vs Hector',
        'Trojan Horse stratagem',
        'Gods fighting alongside mortals'
      ]
    },
    indian: {
      title: 'Kurukshetra War',
      description: 'Eighteen-day war between Pandavas and Kauravas over rightful kingship. Includes the Bhagavad Gita teachings.',
      examples: [
        'Dispute over kingdom inheritance',
        'Krishna as Arjuna\'s charioteer',
        'Bhagavad Gita dialogue before battle',
        'Use of divine astras',
        'Complex rules of warfare (dharma yuddha)'
      ]
    },
    similarities: [
      'Epic scale with massive armies',
      'Divine intervention and guidance',
      'Family conflicts and betrayals',
      'Heroes displaying supernatural prowess',
      'War as turning point in mythological history'
    ],
    differences: [
      'Trojan War lasts ten years, Kurukshetra eighteen days',
      'Greek war is about honor and Helen',
      'Indian war is fundamentally about dharma and righteousness',
      'Bhagavad Gita provides philosophical framework',
      'Indian epic emphasizes moral law even in war',
      'Greek narrative focuses more on individual heroism'
    ]
  }
];

export default function MythologyComparison({ onNavigate }: MythologyComparisonProps) {
  const [selectedComparison, setSelectedComparison] = useState<Comparison>(comparisons[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <ArrowLeftRight className="w-8 h-8 text-orange-600" />
              <h1 className="text-2xl font-bold text-gray-900">Greek vs Indian Mythology</h1>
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
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Bridging Ancient Civilizations
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Explore the fascinating parallels and distinct differences between Greek and Indian mythological traditions
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          {comparisons.map((comparison) => (
            <button
              key={comparison.id}
              onClick={() => setSelectedComparison(comparison)}
              className={`p-4 rounded-xl transition-all duration-300 text-left ${
                selectedComparison.id === comparison.id
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-xl scale-105'
                  : 'bg-white text-gray-900 hover:shadow-lg hover:scale-102'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className={`w-5 h-5 ${
                  selectedComparison.id === comparison.id ? 'text-yellow-200' : 'text-orange-500'
                }`} />
                <h3 className={`font-bold ${
                  selectedComparison.id === comparison.id ? 'text-white' : 'text-gray-900'
                }`}>
                  {comparison.category}
                </h3>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {selectedComparison.category}
            </h2>
            <div className="flex items-center justify-center space-x-3 text-white/90">
              <span className="text-lg">Greek Tradition</span>
              <ArrowLeftRight className="w-6 h-6" />
              <span className="text-lg">Indian Tradition</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 divide-x divide-gray-200">
            <div className="p-8 bg-blue-50">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🏛️</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedComparison.greek.title}
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                {selectedComparison.greek.description}
              </p>
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Key Examples:</h4>
                <ul className="space-y-2">
                  {selectedComparison.greek.examples.map((example, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-8 bg-orange-50">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🕉️</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedComparison.indian.title}
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                {selectedComparison.indian.description}
              </p>
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Key Examples:</h4>
                <ul className="space-y-2">
                  {selectedComparison.indian.examples.map((example, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-orange-500 mt-1">•</span>
                      <span className="text-gray-700">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="p-8 bg-gradient-to-r from-green-50 to-emerald-50">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-xl">✓</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Similarities</h3>
            </div>
            <ul className="grid md:grid-cols-2 gap-3">
              {selectedComparison.similarities.map((similarity, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1 font-bold">✓</span>
                  <span className="text-gray-700">{similarity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Key Differences</h3>
            </div>
            <ul className="space-y-3">
              {selectedComparison.differences.map((difference, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-purple-600 mt-1 font-bold">→</span>
                  <span className="text-gray-700">{difference}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-orange-300 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-orange-600" />
            <span>Cultural Context</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700 leading-relaxed">
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Greek Mythology</h4>
              <p>
                Greek myths served to explain natural phenomena, human nature, and moral lessons through
                dramatic narratives. The gods were anthropomorphic with human emotions, creating relatable
                stories that explored human struggles and virtues. These myths heavily influenced Western
                literature, art, and philosophy.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Indian Mythology</h4>
              <p>
                Indian myths are deeply intertwined with spiritual philosophy, karma, dharma, and the
                pursuit of moksha (liberation). The stories serve not just as entertainment but as vehicles
                for profound spiritual and ethical teachings. Multiple layers of interpretation exist, from
                literal to symbolic to philosophical.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
