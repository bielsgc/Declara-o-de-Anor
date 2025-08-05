import React, { useState, useEffect } from 'react';
import { Heart, ArrowRight, Sparkles, Flower2 } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    emoji: string;
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "Essa pessoa cuida de sorrisos, mas o dela é o que mais ilumina. Qual dessas coisas ela jamais deixaria faltar?",
    options: [
      { text: "Escova e pasta de dente", emoji: "🌸" },
      { text: "Um sorriso alinhado com o coração", emoji: "✨" },
      { text: "Um olhar que anestesia qualquer bad", emoji: "🦋" },
      { text: "Um jeitinho tão doce que dá até cárie ", emoji: "🌿" }
    ]
  },
  {
    id: 2,
    text: "Se ela fosse uma personagem de Pretty Little Liars, o que faria todo mundo se encantar logo de cara?",
    options: [
      { text: "O jeito leve de falar, que faz tudo parecer mais simples", emoji: "🦷" },
      { text: "A sinceridade sem medo, mesmo nas conversas difíceis", emoji: "🌸" },
      { text: "A mistura de charme e tranquilidade, do tipo que dá vontade de ficar perto", emoji: "🦋" },
      { text: "O olhar que parece dizer tudo sem precisar de palavras", emoji: "✨" }
    ]
  },
  {
    id: 3,
    text: "Como seria a aparência de alguém que parece um anjo?",
    options: [
      { text: "Cabelos dourados como raios de sol", emoji: "🌸" },
      { text: "Estatura delicada como uma flor rara", emoji: "🌿" },
      { text: "Presença suave que traz paz instantânea", emoji: "🦋" },
      { text: "Beleza natural que dispensa qualquer artifício", emoji: "✨" }
    ]
  },
  {
    id: 4,
    text: "Se ela fosse uma princesa da Disney, qual dessas ela seria?",
    options: [
      { text: "Fiona", emoji: "🌿" },
      { text: "(Aurora) Bela Adormecida", emoji: "🦷" },
      { text: "Rapunzel", emoji: "🌸" },
      { text: "Cinderela", emoji: "🦋" }
    ]
  },
  {
    id: 5,
    text: "O que mais entrega que ela é do tipo que encanta até nos detalhes?",
    options: [
      { text: "Chora por motivo bobo, e mesmo assim continua sendo a mais forte da história", emoji: "🌸" },
      { text: "Cuida de todo mundo, mas precisa de alguém lembrando ela de se cuidar também", emoji: "🦋" },
      { text: "Esquece até de beber água, mas nunca esquece de ser fofa", emoji: "🌿" },
      { text: "Tem um coração tão grande que até os esquecimentos dela são adoráveis", emoji: "✨" }
    ]
  },
  {
    id: 6,
    text: "Que tipo de energia essa pessoa especial transmite?",
    options: [
      { text: "Aquela calma boa que a gente sente só de estar perto  ", emoji: "🌸" },
      { text: "Borboletas dançando em jardins floridos", emoji: "🦋" },
      { text: "Brisa fresca em manhãs de primavera", emoji: "🌿" },
      { text: "Magia pura que transforma momentos comuns", emoji: "✨" }
    ]
  }
];

function App() {
  const [currentScreen, setCurrentScreen] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showCharacter, setShowCharacter] = useState(true);

  const handleAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setCurrentScreen('result');
      }
    }, 800);
  };

  const FloatingElement = ({ emoji, delay, size = "text-2xl" }: { emoji: string; delay: number; size?: string }) => (
    <div 
      className={`absolute ${size} opacity-20 animate-bounce pointer-events-none`}
      style={{ 
        animationDelay: `${delay}s`,
        animationDuration: '3s',
        left: `${Math.random() * 80 + 10}%`,
        top: `${Math.random() * 70 + 15}%`
      }}
    >
      {emoji}
    </div>
  );

  const DentistCharacter = () => (
    <div className="fixed bottom-4 right-4 z-10 animate-bounce" style={{ animationDuration: '2s' }}>
      <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg border-2 border-pink-200">
        <div className="text-4xl">👩‍⚕️</div>
        <div className="absolute -top-1 -right-1 text-lg">🦷</div>
      </div>
    </div>
  );

  if (currentScreen === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
        <FloatingElement emoji="🌸" delay={0} />
        <FloatingElement emoji="🦋" delay={1} />
        <FloatingElement emoji="✨" delay={2} />
        <FloatingElement emoji="🌿" delay={3} />
        <FloatingElement emoji="🦷" delay={4} />
        
        <DentistCharacter />
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 max-w-lg w-full text-center shadow-xl border border-pink-200/50 animate-fadeIn">
          <div className="text-6xl mb-6 animate-pulse">🦋</div>
          <h1 className="text-3xl font-bold text-pink-600 mb-4 font-cursive leading-tight">
            Joguinho do Amor
          </h1>
          <p className="text-gray-600 text-lg mb-8 font-cursive leading-relaxed">
           Descubra qual o tipo de pessoa que deixa qualquer um admirado com sua personalidade, e que te faz ficar com frio na barriga quando ta perto dando sorrisos bobos. 🌸✨
          </p>
          
          <button
            onClick={() => setCurrentScreen('quiz')}
            className="bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold py-4 px-8 rounded-full hover:from-pink-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 font-cursive text-lg shadow-lg"
          >
            Começar a Descoberta 💕
          </button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'result') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
        <FloatingElement emoji="🦋" delay={0} size="text-3xl" />
        <FloatingElement emoji="🌸" delay={1} size="text-2xl" />
        <FloatingElement emoji="✨" delay={2} size="text-3xl" />
        <FloatingElement emoji="🦷" delay={3} size="text-2xl" />
        <FloatingElement emoji="💛" delay={4} size="text-3xl" />
        
        <DentistCharacter />
        
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 max-w-lg w-full text-center shadow-2xl border border-pink-200/50 animate-fadeIn">
          <div className="text-7xl mb-6 animate-pulse">💛</div>
          <h2 className="text-3xl font-bold text-pink-600 mb-6 font-cursive">
            Revelação! ✨
          </h2>
          
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 mb-6 border border-pink-200">
            <p className="text-gray-700 text-xl leading-relaxed mb-4 font-cursive">
              Se você pensou em
            </p>
            <p className="text-3xl font-bold text-pink-600 mb-4 font-cursive">
              Derlyane Bezerra
            </p>
            <p className="text-gray-700 text-lg leading-relaxed font-cursive">
              Acertou em cheio! 🎯
            </p>
          </div>
          
          <p className="text-gray-600 text-lg leading-relaxed mb-6 font-cursive italic">
            Porque só ela tem esse jeitinho de transformar sorrisos e corações.
            <br />
            Frio na barriga? Ela é o motivo. 💛🦋
          </p>
          
          <div className="flex justify-center space-x-2 text-4xl animate-bounce mb-6">
            🌸🦷🦋
          </div>
          
          <button
            onClick={() => {
              setCurrentScreen('intro');
              setCurrentQuestion(0);
              setSelectedOption(null);
            }}
            className="bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold py-3 px-6 rounded-full hover:from-pink-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 font-cursive"
          >
            Fazer Novamente 🔄
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingElement emoji="🌸" delay={0} />
      <FloatingElement emoji="🦋" delay={1} />
      <FloatingElement emoji="✨" delay={2} />
      <FloatingElement emoji="🌿" delay={3} />
      
      <DentistCharacter />
      
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 max-w-lg w-full shadow-xl border border-pink-200/50">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-500 font-cursive">
              Pergunta {currentQuestion + 1} de {questions.length}
            </span>
            <div className="flex space-x-1">
              {Array.from({ length: questions.length }, (_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i <= currentQuestion ? 'bg-pink-400' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="bg-gradient-to-r from-pink-400 to-purple-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-8 text-center font-cursive leading-relaxed">
            {questions[currentQuestion].text}
          </h2>
          
          <div className="space-y-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedOption !== null}
                className={`w-full p-5 rounded-2xl border-2 text-left transition-all duration-300 transform hover:scale-102 font-cursive ${
                  selectedOption === index
                    ? 'bg-gradient-to-r from-pink-200 to-purple-200 border-pink-400 text-pink-800 scale-105'
                    : 'bg-white/90 border-pink-200 hover:border-pink-300 hover:bg-pink-50 text-gray-700'
                } ${selectedOption !== null && selectedOption !== index ? 'opacity-50' : ''}`}
              >
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{option.emoji}</span>
                  <span className="text-base leading-relaxed">{option.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap');
        .font-cursive {
          font-family: 'Dancing Script', cursive;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}

export default App;