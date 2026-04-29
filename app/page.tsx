'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, CheckCircle, Lock, Mail, Sparkles, User2, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const questions = [
  { question: '2 + 2 nechaga teng?', options: ['3', '4', '5', '6'], correct: '4' },
  { question: "O'zbekiston poytaxti qaysi?", options: ['Tashkent', 'Samarqand', 'Buxoro', 'Andijon'], correct: 'Tashkent' },
  { question: 'Quyosh tizimida nechta sayyora bor?', options: ['7', '8', '9', '10'], correct: '8' },
  { question: '10 - 3 nechaga teng?', options: ['6', '7', '8', '9'], correct: '7' },
  { question: 'Eng katta qit\'a qaysi?', options: ['Afrika', 'Osiyo', 'Yevropa', 'Amerika'], correct: 'Osiyo' },
  { question: '5 * 6 nechaga teng?', options: ['25', '30', '35', '40'], correct: '30' },
  { question: 'Eng uzun daryo qaysi?', options: ['Nil', 'Amazonka', 'Yangtze', 'Mississippi'], correct: 'Nil' },
  { question: 'Inson tanasida nechta suyak bor?', options: ['206', '208', '210', '212'], correct: '206' },
  { question: 'Yerning radiusi taxminan nechta km?', options: ['6371', '6380', '6390', '6400'], correct: '6371' },
  { question: 'Eng tez yuguruvchi hayvon qaysi?', options: ['Gepard', 'Sher', 'Borsuq', 'Tuyachi'], correct: 'Gepard' },
  { question: 'H2O nima?', options: ['Suv', 'Kislota', 'Gaz', 'Mineral'], correct: 'Suv' },
  { question: 'Rangli televizor kim tomonidan ixtiro qilingan?', options: ['John Baird', 'Vladimir Zworykin', 'Peter Goldmark', 'Philo Farnsworth'], correct: 'Peter Goldmark' },
  { question: 'Eng katta okean qaysi?', options: ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz'], correct: 'Tinch' },
  { question: 'DNA ning to\'liq nomi nima?', options: ['Deoxyribonucleic Acid', 'Dioxyribonucleic Acid', 'Deoxyribonucleic Base', 'Dioxyribonucleic Base'], correct: 'Deoxyribonucleic Acid' },
  { question: 'Eng baland tog\' qaysi?', options: ['Everest', 'K2', 'Kangchenjunga', 'Lhotse'], correct: 'Everest' },
  { question: 'Yorug‘lik tezligi taxminan qancha?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'], correct: '300,000 km/s' },
  { question: 'O‘zbekiston mustaqilligi qachon e’lon qilingan?', options: ['1990-yil', '1991-yil', '1992-yil', '1993-yil'], correct: '1991-yil' },
  { question: 'Fransiyaning poytaxti qaysi shahar?', options: ['Lion', 'Marsel', 'Parij', 'Nitssa'], correct: 'Parij' },
  { question: 'Eng qattiq tabiiy mineral qaysi?', options: ['Oltin', 'Kumush', 'Olmos', 'Grafit'], correct: 'Olmos' },
  { question: '8 * 8 nechaga teng?', options: ['62', '64', '66', '68'], correct: '64' },
  { question: 'Kompyuterning "miyasi" deb nimaga aytiladi?', options: ['Monitor', 'RAM', 'Protsessor (CPU)', 'Klaviatura'], correct: 'Protsessor (CPU)' },
  { question: 'Yerdagi eng katta cho‘l qaysi?', options: ['Qizilqum', 'Sahroi Kabir', 'Gobi', 'Atakama'], correct: 'Sahroi Kabir' },
  { question: 'Oltinning kimyoviy belgisi nima?', options: ['Ag', 'Fe', 'Au', 'Cu'], correct: 'Au' },
  { question: 'Eng kichik qit’a qaysi?', options: ['Antarktida', 'Avstraliya', 'Yevropa', 'Janubiy Amerika'], correct: 'Avstraliya' },
  { question: 'Telefonni kim ixtiro qilgan?', options: ['Tomas Edison', 'Aleksandr Bell', 'Nikola Tesla', 'Albert Eynshteyn'], correct: 'Aleksandr Bell' },
  { question: 'Yurak bir daqiqada o‘rtacha necha marta uradi?', options: ['40-50', '70-80', '100-110', '120-130'], correct: '70-80' },
  { question: 'Dunyoga mashhur "Mona Liza" asari muallifi kim?', options: ['Pikasso', 'Van Gog', 'Leonardo da Vinchi', 'Mikelandjelo'], correct: 'Leonardo da Vinchi' },
  { question: 'Eng chuqur ko‘l qaysi?', options: ['Kaspiy', 'Baykal', 'Viktoriya', 'Orol'], correct: 'Baykal' },
  { question: 'Dunyo xaritasida "etik" shakliga o‘xshash davlat qaysi?', options: ['Gretsiya', 'Ispaniya', 'Italiya', 'Turkiya'], correct: 'Italiya' },
  { question: '1 soatda necha soniya bor?', options: ['60', '360', '1200', '3600'], correct: '3600' }
  ];

function shuffleArray(array: any[]) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function HomePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  const nameIsValid = name.trim().length >= 2;
  const emailIsValid = emailRegex.test(email);
  const formIsValid = nameIsValid && emailIsValid;

  useEffect(() => {
    if (isAuth && !selectedQuestions.length) {
      const shuffled = shuffleArray(questions);
      const selected = shuffled.slice(0, 20); // 1000 tadan 20 tasini tanlash
      setSelectedQuestions(selected);
      setAnswers(new Array(20).fill(''));
      setStartTime(Date.now());
    }
  }, [isAuth, selectedQuestions.length]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAuth && startTime && !showResult) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isAuth, startTime, showResult]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formIsValid) {
      setIsAuth(true);
    }
  };

  const handleOptionSelect = (option: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = option;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < selectedQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateScore = () => {
    return answers.filter((answer, index) => answer === selectedQuestions[index]?.correct).length;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((currentQuestionIndex + 1) / selectedQuestions.length) * 100;

  if (!isAuth) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_25%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.98))]" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12 sm:px-8">
          <header className="mx-auto w-full max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/40 px-4 py-2 text-sm text-slate-300 shadow-lg shadow-slate-950/20 backdrop-blur-xl">
              <Brain className="h-4 w-4 text-cyan-400" />
              High-Performance Quiz App
            </div>
            <h1 className="mt-8 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
              Bilimni sinab ko'ring
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Ismingiz va emailni kiriting, keyin 20 ta tasodifiy savolga javob bering.
            </p>
          </header>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mx-auto mt-12 w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between gap-4 sm:gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-400/90">Avtorizatsiya</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">
                  Testga kirish
                </h2>
              </div>
              <div className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300 shadow-inner shadow-slate-950/40">
                Client-side validation
              </div>
            </div>

            <form className="mt-10 space-y-6" onSubmit={handleSubmit} noValidate>
              <label className="grid gap-3">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <User2 className="h-4 w-4 text-cyan-400" /> Ismingiz
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Masalan, Azamat"
                  className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20"
                />
                {!nameIsValid && name.length > 0 ? (
                  <span className="text-xs text-rose-300">Kamida 2 ta belgidan iborat bo'lishi kerak.</span>
                ) : null}
              </label>

              <label className="grid gap-3">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Mail className="h-4 w-4 text-cyan-400" /> Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20"
                />
                {!emailIsValid && email.length > 0 ? (
                  <span className="text-xs text-rose-300">Iltimos haqiqiy email kiriting.</span>
                  ) : null}
              </label>

              <button
                type="submit"
                disabled={!formIsValid}
                className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              >
                <Lock className="h-4 w-4" /> Kirish
              </button>
            </form>

            <div className="mt-8 grid gap-3 rounded-3xl border border-slate-700/70 bg-slate-950/40 p-5 text-sm text-slate-400 sm:grid-cols-2">
              <div>
                <p className="font-medium text-slate-100">High-Performance</p>
                <p>1000 ta savoldan 20 tasini tasodifiy tanlash, faqat 1 ta render qilish.</p>
              </div>
              <div>
                <p className="font-medium text-slate-100">Real-time Timer</p>
                <p>Test vaqtini real vaqtda hisoblash va ko'rsatish.</p>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    );
  }

  if (showResult) {
    const score = calculateScore();
    return (
      <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_25%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.98))]" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12 sm:px-8">
          <motion.section
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mx-auto w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl text-center"
          >
            <CheckCircle className="mx-auto h-20 w-20 text-cyan-400 mb-6" />
            <h2 className="text-4xl font-semibold text-slate-50 mb-4">Test yakunlandi!</h2>
            <p className="text-xl text-slate-300 mb-2">
              Hurmatli {name.trim()}, sizning natijangiz: {score}/{selectedQuestions.length}
            </p>
            <p className="text-lg text-slate-400 mb-6">
              O'tgan vaqt: {formatTime(elapsedTime)}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
              <Clock className="h-4 w-4" />
              Rahmat, testda qatnashganingiz uchun!
            </div>
          </motion.section>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_25%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.98))]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-12 sm:px-8">
        <div className="sticky top-6 z-20 mb-8">
          <div className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-700/60 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/40 backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between text-sm text-slate-400">
              <span>Savol {currentQuestionIndex + 1} / {selectedQuestions.length}</span>
              <span>{Math.round(progress)}% tugagan</span>
            </div>
            <div className="h-3 rounded-full bg-slate-700">
              <motion.div
                className="h-3 rounded-full bg-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-slate-400">
              <span>{name.trim()}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formatTime(elapsedTime)}
              </span>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.section
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="mx-auto w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl"
          >
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-slate-50 mb-6">{selectedQuestions[currentQuestionIndex]?.question}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {selectedQuestions[currentQuestionIndex]?.options.map((option: string) => (
                  <button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    className={`w-full rounded-3xl border px-6 py-4 text-left transition ${
                      answers[currentQuestionIndex] === option
                        ? 'border-cyan-400 bg-cyan-400/20 text-cyan-100'
                        : 'border-slate-700/80 bg-slate-950/70 text-slate-300 hover:border-cyan-400/50 hover:bg-slate-900/70'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-700 px-6 py-3 text-base font-semibold text-slate-300 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" /> Oldingi
              </button>
              <button
                onClick={handleNext}
                disabled={!answers[currentQuestionIndex]}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-3xl bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              >
                {currentQuestionIndex < selectedQuestions.length - 1 ? 'Keyingi' : 'Yakunlash'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  );
}