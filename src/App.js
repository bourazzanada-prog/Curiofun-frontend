import React, { useState } from 'react';
import './styles.css';

const WORLDS_DATA = [
  {
    id: 1,
    name: "La Forêt des Curieux",
    subtitle: "Explore la nature et les animaux",
    primaryColor: "#2EC4B6",
    secondaryColor: "#1B9AAA",
    bgGradient: "linear-gradient(180deg, #E0F7FA 0%, #D8F3DC 55%, #B7E4C7 100%)",
    decorIcons: ["🌲", "🍄", "🦋", "🌻"],
    doorName: "Porte de l'Océan",
    unlocked: true,
    levels: [
      {
        id: 101,
        title: "Les Secrets de la Forêt",
        icon: "🌱",
        completed: true,
        question: "Quel animal dort la tête en bas dans les arbres ou les grottes ?",
        options: ["La chauve-souris 🦇", "L'écureuil 🐿️", "Le hérisson 🦔"],
        answer: 0
      },
      {
        id: 102,
        title: "Le Pont des Énigmes",
        icon: "🦊",
        completed: false,
        question: "Combien de pattes possède une araignée ?",
        options: ["6 pattes", "8 pattes", "10 pattes"],
        answer: 1
      },
      {
        id: 103,
        title: "L'Arbre Géant",
        icon: "🌳",
        completed: false,
        question: "De quoi les plantes ont-elles besoin pour fabriquer leur nourriture ?",
        options: ["De lumière du soleil ☀️", "De chocolat 🍫", "De neige ❄️"],
        answer: 0
      }
    ]
  },
  {
    id: 2,
    name: "L'Océan des Mystères",
    subtitle: "Plonge avec les dauphins et les coraux",
    primaryColor: "#00B4D8",
    secondaryColor: "#0077B6",
    bgGradient: "linear-gradient(180deg, #CAF0F8 0%, #90E0EF 55%, #48CAE4 100%)",
    decorIcons: ["🐠", "🐙", "🪸", "🐚"],
    doorName: "Porte du Volcan",
    unlocked: false,
    levels: [
      {
        id: 201,
        title: "Le Récif Arc-en-Ciel",
        icon: "🐠",
        completed: false,
        question: "Quel est le plus grand animal vivant sur Terre ?",
        options: ["Le requin blanc 🦈", "La baleine bleue 🐋", "L'éléphant 🐘"],
        answer: 1
      },
      {
        id: 202,
        title: "La Grotte aux Perles",
        icon: "🐚",
        completed: false,
        question: "Combien de cœurs possède une pieuvre ?",
        options: ["1 cœur", "2 cœurs", "3 cœurs"],
        answer: 2
      }
    ]
  },
  {
    id: 3,
    name: "Le Volcan des Étincelles",
    subtitle: "Relevez les défis des cristaux magiques",
    primaryColor: "#FF6B35",
    secondaryColor: "#D62828",
    bgGradient: "linear-gradient(180deg, #FFF3B0 0%, #FFD166 55%, #F77F00 100%)",
    decorIcons: ["🌋", "💎", "🔥", "🦖"],
    doorName: "Porte des Étoiles",
    unlocked: false,
    levels: [
      {
        id: 301,
        title: "La Caverne de Cristal",
        icon: "💎",
        completed: false,
        question: "Quelle planète est surnommée la planète rouge ?",
        options: ["Vénus", "Mars", "Jupiter"],
        answer: 1
      },
      {
        id: 302,
        title: "Le Sommet du Dragon",
        icon: "🐉",
        completed: false,
        question: "Combien font 7 × 8 ?",
        options: ["54", "56", "64"],
        answer: 1
      }
    ]
  }
];

function MascotFox({ mood, onClick }) {
  return (
    <div className={`mascot-svg-wrapper mood-${mood}`} onClick={onClick} title="Clique sur moi !">
      <svg viewBox="0 0 160 160" className="fox-svg">
        <polygon points="32,62 20,18 62,42" fill="#FF6B35" stroke="#D94E1F" strokeWidth="3" />
        <polygon points="36,54 28,28 54,44" fill="#FFE8D6" />
        <polygon points="128,62 140,18 98,42" fill="#FF6B35" stroke="#D94E1F" strokeWidth="3" />
        <polygon points="124,54 132,28 106,44" fill="#FFE8D6" />

        <ellipse cx="80" cy="88" rx="54" ry="46" fill="#FF6B35" />
        <path d="M 28 92 Q 52 84 80 112 Q 108 84 132 92 Q 124 134 80 134 Q 36 134 28 92 Z" fill="#FFFFFF" />

        <path d="M 48 48 Q 80 30 112 48 Z" fill="#00B4D8" />
        <rect x="42" y="46" width="76" height="8" rx="4" fill="#FFBE0B" />

        <g className="fox-eyes">
          {mood === 'celebrate' ? (
            <>
              <path d="M 52 78 Q 60 68 68 78" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
              <path d="M 92 78 Q 100 68 108 78" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="60" cy="78" r="7" fill="#1E293B" />
              <circle cx="62" cy="76" r="2.5" fill="#FFFFFF" />
              <circle cx="100" cy="78" r="7" fill="#1E293B" />
              <circle cx="102" cy="76" r="2.5" fill="#FFFFFF" />
            </>
          )}
        </g>

        <ellipse cx="80" cy="96" rx="8" ry="6" fill="#1E293B" />
        <ellipse cx="82" cy="94" rx="2.5" ry="1.5" fill="#FFFFFF" />

        {mood === 'celebrate' ? (
          <path d="M 66 108 Q 80 124 94 108 Z" fill="#FF4D6D" />
        ) : (
          <path d="M 68 108 Q 80 118 92 108" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

export default function App() {
  const [worlds, setWorlds] = useState(WORLDS_DATA);
  const [xp, setXp] = useState(100);
  const [streak] = useState(3);
  const [coins, setCoins] = useState(40);
  const [activeNav, setActiveNav] = useState('aventure');
  const [mascotMood, setMascotMood] = useState('happy');
  const [mascotText, setMascotText] = useState("Salut l'explorateur ! Clique sur le niveau orange qui rebondit pour commencer !");

  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [openingDoorId, setOpeningDoorId] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const triggerCelebration = (message) => {
    setMascotMood('celebrate');
    setMascotText(message);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      setMascotMood('happy');
    }, 3200);
  };

  const handleOpenLevel = (worldIndex, levelIndex) => {
    const world = worlds[worldIndex];
    const level = world.levels[levelIndex];
    setSelectedOption(null);
    setQuizFeedback(null);
    setSelectedChallenge({ worldIndex, levelIndex, level, world });
    setMascotMood('excited');
    setMascotText(`Défi ouvert : "${level.title}" ! Tu vas y arriver !`);
  };

  const handleAnswerSubmit = (optionIdx) => {
    setSelectedOption(optionIdx);
    const { worldIndex, levelIndex, level } = selectedChallenge;

    if (optionIdx === level.answer) {
      setQuizFeedback('correct');

      setTimeout(() => {
        const updatedWorlds = [...worlds];
        const targetWorld = updatedWorlds[worldIndex];
        const targetLevel = targetWorld.levels[levelIndex];

        if (!targetLevel.completed) {
          targetLevel.completed = true;
          setXp((prev) => prev + 60);
          setCoins((prev) => prev + 20);
        }

        const isWorldFinished = targetWorld.levels.every((lvl) => lvl.completed);
        setSelectedChallenge(null);

        if (isWorldFinished && updatedWorlds[worldIndex + 1] && !updatedWorlds[worldIndex + 1].unlocked) {
          setOpeningDoorId(targetWorld.id);
          triggerCelebration(`WOUAH ! La ${targetWorld.doorName} s'ouvre en grand !`);

          setTimeout(() => {
            updatedWorlds[worldIndex + 1].unlocked = true;
            setWorlds([...updatedWorlds]);
            setOpeningDoorId(null);
            setMascotText(`Bienvenue dans ${updatedWorlds[worldIndex + 1].name} ! Un tout nouveau monde t'attend !`);
          }, 1600);
        } else {
          setWorlds([...updatedWorlds]);
          triggerCelebration(`Super réponse ! +60 XP et +20 pièces gagnées !`);
        }
      }, 900);
    } else {
      setQuizFeedback('wrong');
      setMascotText("Oups, presque ! Réessaie une autre réponse, je crois en toi !");
    }
  };

  const handleMascotPoke = () => {
    const phrases = [
      "Chaque porte cache un nouveau monde merveilleux !",
      "Tu es un vrai champion de la curiosité !",
      "Clique sur un niveau lumineux pour gagner des pièces d'or !",
      "Prêt pour ta prochaine découverte ?"
    ];
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setMascotMood('celebrate');
    setMascotText(randomPhrase);
    setTimeout(() => setMascotMood('happy'), 1500);
  };

  return (
    <div className="app-wrapper">
      {showConfetti && (
        <div className="confetti-layer" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.6}s`,
                backgroundColor: ['#FFBE0B', '#FF6B35', '#00B4D8', '#2EC4B6', '#FF4D6D'][i % 5]
              }}
            />
          ))}
        </div>
      )}

      <header className="top-bar">
        <div className="brand">
          <div className="brand-logo-spin">🧭</div>
          <h1>Curio<span>Fun</span></h1>
        </div>

        <div className="hud-stats">
          <div className="hud-badge streak">
            <span className="bounce-icon">🔥</span>
            <span>{streak} jours</span>
          </div>
          <div className="hud-badge xp">
            <span className="bounce-icon">⚡</span>
            <span>{xp} XP</span>
          </div>
          <div className="hud-badge coins">
            <span className="bounce-icon">🪙</span>
            <span>{coins}</span>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        <nav className="left-menu">
          {[
            { id: 'aventure', icon: '🗺️', label: 'Aventure' },
            { id: 'defis', icon: '🎯', label: 'Défis Express' },
            { id: 'tresors', icon: '🏆', label: 'Mes Trophées' },
            { id: 'boutique', icon: '🎨', label: 'Atelier Style' }
          ].map((item) => (
            <button
              key={item.id}
              className={`menu-btn ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span className="menu-emoji">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <main className="adventure-feed">
          {worlds.map((world, wIndex) => (
            <div
              key={world.id}
              className={`world-island ${world.unlocked ? 'is-unlocked' : 'is-locked'}`}
              style={{ background: world.unlocked ? world.bgGradient : '#E2E8F0' }}
            >
              {world.unlocked && (
                <div className="world-particles" aria-hidden="true">
                  {world.decorIcons.map((deco, idx) => (
                    <span key={idx} className={`floating-deco deco-${idx}`}>
                      {deco}
                    </span>
                  ))}
                </div>
              )}

              <div
                className="island-banner"
                style={{
                  backgroundColor: world.unlocked ? world.primaryColor : '#94A3B8',
                  boxShadow: `0 6px 0 ${world.unlocked ? world.secondaryColor : '#64748B'}`
                }}
              >
                <div>
                  <span className="world-pill">MONDE {world.id}</span>
                  <h2>{world.name}</h2>
                  <p>{world.subtitle}</p>
                </div>
                <div className="island-main-emoji">{world.decorIcons[0]}</div>
              </div>

              <div className="winding-map">
                <svg className="map-path-svg" viewBox="0 0 300 320" preserveAspectRatio="none">
                  <path
                    d="M 150 20 C 260 80, 40 160, 150 220 C 230 265, 150 300, 150 315"
                    fill="none"
                    stroke={world.unlocked ? '#FFFFFF' : '#CBD5E1'}
                    strokeWidth="16"
                    strokeDasharray="18 14"
                    strokeLinecap="round"
                  />
                </svg>

                {world.levels.map((level, lIndex) => {
                  const isPlayable =
                    world.unlocked && (lIndex === 0 || world.levels[lIndex - 1].completed);
                  const alignmentClass =
                    lIndex % 3 === 0 ? 'align-center' : lIndex % 3 === 1 ? 'align-right' : 'align-left';

                  return (
                    <div key={level.id} className={`stage-node ${alignmentClass}`}>
                      <button
                        className={`stage-circle ${
                          level.completed ? 'done' : isPlayable ? 'ready' : 'locked'
                        }`}
                        disabled={!world.unlocked || (!isPlayable && !level.completed)}
                        onClick={() => handleOpenLevel(wIndex, lIndex)}
                      >
                        <span className="stage-icon">{level.completed ? '⭐' : level.icon}</span>
                        {isPlayable && !level.completed && <span className="play-tag">JOUER !</span>}
                      </button>
                      <div className="stage-title">{level.title}</div>
                    </div>
                  );
                })}
              </div>

              {wIndex < worlds.length - 1 && (
                <div className="portal-zone">
                  <div
                    className={`portal-gate ${worlds[wIndex + 1].unlocked ? 'is-open' : ''} ${
                      openingDoorId === world.id ? 'is-opening' : ''
                    }`}
                  >
                    <div className="gate-frame">
                      <div className="gate-door-left"></div>
                      <div className="gate-door-right"></div>
                      <span className="gate-center-icon">
                        {worlds[wIndex + 1].unlocked ? '✨🌈✨' : '🔐'}
                      </span>
                    </div>
                    <div className="gate-label">
                      {worlds[wIndex + 1].unlocked
                        ? `${world.doorName} Ouverte !`
                        : `Termine ce monde pour ouvrir la ${world.doorName}`}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </main>

        <aside className="right-sidebar">
          <div className="mascot-box">
            <MascotFox mood={mascotMood} onClick={handleMascotPoke} />
            <div className="dialogue-cloud">
              <p>{mascotText}</p>
            </div>
          </div>

          <div className="quest-box">
            <div className="quest-header">
              <span>🎁 Coffre d'Aventure</span>
              <strong>{Math.min(xp, 300)} / 300 XP</strong>
            </div>
            <div className="quest-track">
              <div
                className="quest-fill"
                style={{ width: `${Math.min((xp / 300) * 100, 100)}%` }}
              ></div>
            </div>
            <p className="quest-hint">Remplis la jauge pour gagner une médaille d'explorateur !</p>
          </div>
        </aside>
      </div>

      {selectedChallenge && (
        <div className="modal-backdrop">
          <div className="challenge-modal">
            <button className="close-modal-btn" onClick={() => setSelectedChallenge(null)}>
              ✖
            </button>
            <div className="modal-badge">{selectedChallenge.level.icon} Défi CurioFun</div>
            <h3>{selectedChallenge.level.title}</h3>
            <p className="modal-question">{selectedChallenge.level.question}</p>

            <div className="options-list">
              {selectedChallenge.level.options.map((opt, idx) => {
                let btnState = '';
                if (selectedOption === idx) {
                  btnState = quizFeedback === 'correct' ? 'opt-correct' : 'opt-wrong';
                }
                return (
                  <button
                    key={idx}
                    className={`option-btn ${btnState}`}
                    onClick={() => handleAnswerSubmit(idx)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizFeedback === 'correct' && (
              <div className="feedback-banner success">🎉 Bravo ! C'est la bonne réponse !</div>
            )}
            {quizFeedback === 'wrong' && (
              <div className="feedback-banner retry">🤔 Essaie encore, tu vas trouver !</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}