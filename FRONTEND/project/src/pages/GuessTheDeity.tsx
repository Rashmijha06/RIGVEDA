import { useState } from 'react';
import { Home, Trophy, RefreshCw, Check, X } from 'lucide-react';

interface GuessTheDeityProps {
  onNavigate: (page: 'home' | 'game' | 'explore' | 'profile') => void;
}

interface Question {
  id: number;
  description: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  imageUrl?: string;
}

const questions: Question[] = [
  {
    id: 1,
    description: "King of the gods, wielder of the thunderbolt (Vajra), slayer of the demon Vritra who held back the waters. Associated with storms, warfare, and rain.",
    options: ["Agni", "Indra", "Varuna", "Surya"],
    correctAnswer: "Indra",
    explanation: "Indra is the most prominent deity in the Rigveda, mentioned in over 250 hymns as the king of gods and lord of heaven.",
    imageUrl: "",
  },
  {
    id: 2,
    description: "The divine fire, messenger between humans and gods, present in every sacrifice. Has three forms: terrestrial fire, lightning, and the sun.",
    options: ["Indra", "Agni", "Soma", "Rudra"],
    correctAnswer: "Agni",
    explanation: "Agni is the fire god and the second most important deity in the Rigveda, featured in over 200 hymns.",
    imageUrl: ""
  },
  {
    id: 3,
    description: "Lord of the cosmic order (Rita), guardian of moral law, associated with the waters and oceans. Upholder of truth and divine justice.",
    options: ["Mitra", "Varuna", "Yama", "Vayu"],
    correctAnswer: "Varuna",
    explanation: "Varuna is the upholder of cosmic and moral law, often invoked alongside Mitra as the protector of oaths.",
    imageUrl: ""
  },
  {
    id: 4,
    description: "The divine personification of the sacred ritual drink, pressed from a plant. Source of immortality and divine inspiration for gods and poets.",
    options: ["Soma", "Indra", "Agni", "Maruts"],
    correctAnswer: "Soma",
    explanation: "Soma is both a deity and the sacred drink central to Vedic rituals, dedicated an entire book (Mandala 9) in the Rigveda.",
    imageUrl: ""
  },
  {
    id: 5,
    description: "The solar deity, all-seeing eye of the gods who witnesses all deeds. Dispeller of darkness and disease, crossing the sky in a chariot.",
    options: ["Ushas", "Surya", "Savitar", "Pushan"],
    correctAnswer: "Surya",
    explanation: "Surya is the sun god, often depicted as the eye of Varuna and Mitra, witnessing all actions of humanity.",
    imageUrl: ""
  },
  {
    id: 6,
    description: "The dawn goddess who brings light and dispels darkness. Herald of the sun, associated with new beginnings and rejuvenation.",
    options: ["Ushas", "Sarasvati", "Prithvi", "Vishnu"],
    correctAnswer: "Ushas",
    explanation: "Ushas is the personification of dawn, celebrated in numerous hymns for her role in bringing light to the world.",
    imageUrl: ""

  },
  {
    id: 7,
    description: "The wind god, breath of life who moves the clouds and spreads the fragrance of plants. Associated with freedom and movement.",
    options: ["Vayu", "Rudra", "Maruts", "Ashvins"],
    correctAnswer: "Vayu",
    explanation: "Vayu is the god of wind and air, essential for life and often invoked for health and vitality.",
    imageUrl: ""
  },
  {
    id: 8,
    description: "Twin horsemen deities, divine physicians who bring health and healing. Associated with dawn and dusk, rescuers of the sick.",
    options: ["Ashvins", "Maruts", "Rudra", "Vishnu"],
    correctAnswer: "Ashvins",
    explanation: "The Ashvins are twin gods known for their healing powers, often called upon in hymns for health and recovery.",
    imageUrl: ""
  },
  {
    id: 9,
    description: "The storm gods, fierce warriors who ride the winds and thunderclouds. Associated with battle, strength, and protection.",
    options: ["Maruts", "Rudra", "Vayu", "Indra"],
    correctAnswer: "Maruts",
    explanation: "The Maruts are a group of storm deities, often depicted as fierce warriors accompanying Indra in battle.",
    imageUrl: ""
  },
  {
    id: 10,
    description: "The fierce god of storms and the hunt, associated with wild nature and disease. Later identified with Shiva in Hindu tradition.",
    options: ["Rudra", "Vayu", "Agni", "Varuna"],
    correctAnswer: "Rudra",
    explanation: "Rudra is a complex deity associated with storms, hunting, and healing, later evolving into the god Shiva.",
    imageUrl: ""
  },
  {
    id: 11,
    description: "The preserver god, associated with cosmic order and protection. Later becomes one of the principal deities in Hinduism.",
    options: ["Vishnu", "Brahma", "Shiva", "Indra"],
    correctAnswer: "Vishnu",
    explanation: "Vishnu is mentioned in the Rigveda as a minor deity associated with cosmic order, later becoming a major god in Hinduism.",
    imageUrl: ""
  },
  {
    id: 12,
    description: "The goddess of knowledge, music, and arts, associated with the Sarasvati river. Later revered as the consort of Brahma.",
    options: ["Sarasvati", "Lakshmi", "Parvati", "Durga"],
    correctAnswer: "Sarasvati",
    explanation: "Sarasvati is the goddess of wisdom and arts, celebrated in the Rigveda as the river and the divine muse.",
    imageUrl: ""
  },
  {
    id: 13,
    description: "The earth goddess, mother of all life, provider of sustenance and fertility. Often invoked alongside Dyaus Pita (Sky Father).",
    options: ["Prithvi", "Sarasvati", "Ushas", "Lakshmi"],
    correctAnswer: "Prithvi",
    explanation: "Prithvi is the personification of the earth, revered as the nurturing mother who sustains all living beings.",
    imageUrl: ""
  },
  {
    id: 14,
    description: "Guardian of travelers, herdsmen and the roads; a kindly pastoral deity who watches over journeys and cattle.",
    options: ["Pushan", "Bhaga", "Mitra", "Savitar"],
    correctAnswer: "Pushan",
    explanation: "Pushan is the protector of travelers and herds, guiding people on safe paths and guarding flocks.",
    imageUrl: ""
  },
  {
    id: 15,
    description: "A god of friendship, contracts, and the morning; often paired with Varuna as a twin guardian of social order.",
    options: ["Mitra", "Varuna", "Indra", "Brihaspati"],
    correctAnswer: "Mitra",
    explanation: "Mitra frequently appears alongside Varuna in Vedic hymns as the protector of agreements and social harmony.",
    imageUrl: ""
  },
  {
    id: 16,
    description: "Mother of the gods and the personification of the infinite; associated with the cosmic order and the Adityas.",
    options: ["Aditi", "Diti", "Sarasvati", "Prithvi"],
    correctAnswer: "Aditi",
    explanation: "Aditi is the mother of many gods (the Adityas) and represents the boundless, maternal principle in the Vedas.",
    imageUrl: ""
  },
  {
    id: 17,
    description: "A solar deity invoked with the verb 'to stimulate'—blessed with life-giving rays, often invoked at dawn and important rites.",
    options: ["Savitar", "Surya", "Varuna", "Agni"],
    correctAnswer: "Savitar",
    explanation: "Savitar is a Vedic solar god associated with stimulation and auspicious action; he's the subject of the Gayatri mantra's deity.",
    imageUrl: ""
  },
  {
    id: 18,
    description: "Personification of rain and fertility, a god whose downpour renews crops and fills rivers and reservoirs.",
    options: ["Parjanya", "Indra", "Vayu", "Maruts"],
    correctAnswer: "Parjanya",
    explanation: "Parjanya is a rain deity invoked for showers and agricultural fertility in the Vedic corpus.",
    imageUrl: ""
  },
  {
    id: 19,
    description: "A dispenser of wealth and prosperity, often invoked for good fortune and the sharing of riches.",
    options: ["Bhaga", "Pushan", "Brihaspati", "Agni"],
    correctAnswer: "Bhaga",
    explanation: "Bhaga is the god associated with good fortune and the fair distribution of wealth and blessings.",
    imageUrl: ""
  },
  {
    id: 20,
    description: "The priestly lord and guru of the gods, associated with sacred speech, prayer, and ritual expertise.",
    options: ["Brihaspati", "Brahma", "Mitra", "Ganesha"],
    correctAnswer: "Brihaspati",
    explanation: "Brihaspati acts as the priest and counselor of the gods, known for his role in sacrificial rites and wisdom.",
    imageUrl: ""
  },
  {
    id: 21,
    description: "The Sky Father; the paternal celestial figure paired with the Earth Mother in early Vedic cosmology.",
    options: ["Dyaus Pita", "Varuna", "Surya", "Indra"],
    correctAnswer: "Dyaus Pita",
    explanation: "Dyaus Pita is the Vedic sky-father, an ancient Indo-European deity cognate with Zeus and Jupiter.",
    imageUrl: ""
  },
  {
    id: 22,
    description: "Personified waters—rivers, streams, and the nourishing principle of all liquids invoked for cleansing and life.",
    options: ["Apas", "Sarasvati", "Prithvi", "Aditi"],
    correctAnswer: "Apas",
    explanation: "Apas (the Waters) are invoked in the Rigveda for purification, fertility, and life-giving properties.",
    imageUrl: ""
  },
  {
    id: 23,
    description: "The goddess of speech and sacred utterance, source of hymns and poetic inspiration for the seers.",
    options: ["Vac", "Sarasvati", "Ushas", "Nirrti"],
    correctAnswer: "Vac",
    explanation: "Vāc is the personification of speech and verbal power, the divine source of inspired poetry and liturgy.",
    imageUrl: ""
  },
  {
    id: 24,
    description: "The first mortal to die who became ruler of the departed; later a judge of the dead and guardian of the afterlife.",
    options: ["Yama", "Agni", "Varuna", "Indra"],
    correctAnswer: "Yama",
    explanation: "Yama is the lord of the dead in Vedic tradition, establishing the pattern of proper burial and the afterlife.",
    imageUrl: ""
  },
  {
    id: 25,
    description: "The divine artisan and craftsman who fashions the sacred implements and creates the forms of the gods.",
    options: ["Tvastar", "Brihaspati", "Rbhus", "Pushan"],
    correctAnswer: "Tvastar",
    explanation: "Tvastar (Tvashtri) is the artisan deity who shapes divine implements and sometimes is linked to the creation of forms.",
    imageUrl: ""
  },
  {
    id: 26,
    description: "A trio of skillful craftsmen and seers who perform wondrous works and are celebrated for their technical art.",
    options: ["Rbhus", "Maruts", "Ashvins", "Gandharvas"],
    correctAnswer: "Rbhus",
    explanation: "The Rbhus are legendary artisans in Vedic mythology known for their skillful, almost magical craftsmanship.",
    imageUrl: ""
  },
  {
    id: 27,
    description: "A faithful hound of the gods who plays a role in Vedic narratives, particularly in recovering lost cattle.",
    options: ["Sarama", "Sarasvati", "Rbhus", "Ushas"],
    correctAnswer: "Sarama",
    explanation: "Sarama is a mythic hound associated with Indra who is praised for finding stolen cattle and tracking down truth.",
    imageUrl: ""
  },
  {
    id: 28,
    description: "A goddess associated with misfortune, decay, and the darker, destructive forces in the cosmic order.",
    options: ["Nirrti", "Aditi", "Vaca", "Ushas"],
    correctAnswer: "Nirrti",
    explanation: "Nirrti represents calamity and dissolution in the Vedas; she is the opposite of auspiciousness and order.",
    imageUrl: ""
  },
  {
    id: 29,
    description: "A sacred and later-deified river, rising to prominence in later Vedic and epic literature as a major holy stream.",
    options: ["Ganga", "Sarasvati", "Apas", "Prithvi"],
    correctAnswer: "Ganga",
    explanation: "The Ganga becomes an important sacred river in later Vedic and post-Vedic texts; references in the Rigveda are more limited but present.",
    imageUrl: ""
  },
  {
    id: 30,
    description: "A patron deity of craftsmen and later identified with the divine architect; credited with creative craft and cosmic building.",
    options: ["Vishvakarma", "Tvastar", "Brihaspati", "Rbhus"],
    correctAnswer: "Vishvakarma",
    explanation: "Vishvakarma is the divine architect in later Hindu tradition; his roots connect to Vedic notions of cosmic craftsmanship and making.",
    imageUrl: ""
  }
];

export default function GuessTheDeity({ onNavigate }: GuessTheDeityProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameCompleted(false);
  };

  if (gameCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="p-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-full">
                <Trophy className="w-16 h-16 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Quiz Completed!</h2>
            <p className="text-2xl text-gray-700 mb-8">
              Your Score: <span className="font-bold text-orange-600">{score}</span> out of {questions.length}
            </p>
            <div className="mb-8">
              {score === questions.length && (
                <p className="text-xl text-green-600 font-semibold">Perfect! You are a Vedic scholar!</p>
              )}
              {score >= questions.length * 0.7 && score < questions.length && (
                <p className="text-xl text-blue-600 font-semibold">Excellent knowledge of the deities!</p>
              )}
              {score >= questions.length * 0.5 && score < questions.length * 0.7 && (
                <p className="text-xl text-yellow-600 font-semibold">Good effort! Keep learning!</p>
              )}
              {score < questions.length * 0.5 && (
                <p className="text-xl text-gray-600 font-semibold">Explore more to deepen your understanding!</p>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Play Again</span>
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition-colors shadow-md"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>
          <div className="flex items-center space-x-4">
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="text-gray-600">Score: </span>
              <span className="font-bold text-orange-600">{score}/{questions.length}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Guess the Deity</h2>
              <span className="text-gray-600 font-medium">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {currentQuestion.description}
            </p>
          </div>

          <div className="grid gap-4 mb-8">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQuestion.correctAnswer;
              const showCorrectAnswer = showResult && isCorrect;
              const showWrongAnswer = showResult && isSelected && !isCorrect;

              return (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showResult}
                  className={`p-4 rounded-xl text-left transition-all duration-300 ${
                    showCorrectAnswer
                      ? 'bg-green-100 border-2 border-green-500'
                      : showWrongAnswer
                      ? 'bg-red-100 border-2 border-red-500'
                      : isSelected
                      ? 'bg-orange-100 border-2 border-orange-500'
                      : 'bg-gray-50 border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50'
                  } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-900">{option}</span>
                    {showCorrectAnswer && <Check className="w-6 h-6 text-green-600" />}
                    {showWrongAnswer && <X className="w-6 h-6 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className="mb-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
              <h3 className="text-lg font-bold text-blue-900 mb-2">Explanation</h3>
              <p className="text-blue-800 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {showResult && (
            <button
              onClick={handleNext}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
