export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
};

const sampleQuestions: Omit<QuizQuestion, 'id'>[] = [
  {
    question: '2 + 2 nechaga teng?',
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
  },
  {
    question: "O'zbekiston poytaxti qaysi?",
    options: ['Tashkent', 'Samarqand', 'Buxoro', 'Andijon'],
    correctIndex: 0,
  },
  {
    question: 'Quyosh tizimida nechta sayyora bor?',
    options: ['7', '8', '9', '10'],
    correctIndex: 1,
  },
  {
    question: '10 - 3 nechaga teng?',
    options: ['6', '7', '8', '9'],
    correctIndex: 1,
  },
  {
    question: 'Eng katta qit\'a qaysi?',
    options: ['Afrika', 'Osiyo', 'Yevropa', 'Amerika'],
    correctIndex: 1,
  },
  {
    question: '5 * 6 nechaga teng?',
    options: ['25', '30', '35', '40'],
    correctIndex: 1,
  },
  {
    question: 'Eng uzun daryo qaysi?',
    options: ['Nil', 'Amazonka', 'Yangtze', 'Mississippi'],
    correctIndex: 0,
  },
  {
    question: 'Inson tanasida nechta suyak bor?',
    options: ['196', '202', '206', '212'],
    correctIndex: 2,
  },
  {
    question: 'Yerning radiusi taxminan nechta km?',
    options: ['6371', '6380', '6390', '6400'],
    correctIndex: 0,
  },
  {
    question: 'Eng tez yuguruvchi hayvon qaysi?',
    options: ['Gepard', 'Sher', 'Borsuq', 'Tuyachi'],
    correctIndex: 0,
  },
  {
    question: 'H2O nima?',
    options: ['Suv', 'Kislota', 'Gaz', 'Mineral'],
    correctIndex: 0,
  },
  {
    question: 'Rangli televizor kim tomonidan ixtiro qilingan?',
    options: ['John Baird', 'Vladimir Zworykin', 'Peter Goldmark', 'Philo Farnsworth'],
    correctIndex: 2,
  },
  {
    question: 'Eng katta okean qaysi?',
    options: ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz'],
    correctIndex: 0,
  },
  {
    question: 'DNA ning to\'liq nomi nima?',
    options: ['Deoxyribonucleic Acid', 'Dioxyribonucleic Acid', 'Deoxyribonucleic Base', 'Dioxyribonucleic Base'],
    correctIndex: 0,
  },
  {
    question: 'Eng baland tog\' qaysi?',
    options: ['Everest', 'K2', 'Kangchenjunga', 'Lhotse'],
    correctIndex: 0,
  },
];

export const allQuestions: QuizQuestion[] = Array.from({ length: 1000 }, (_, index) => {
  const sampleIndex = index % sampleQuestions.length;
  const sample = sampleQuestions[sampleIndex];
  const variantNumber = Math.floor(index / sampleQuestions.length) + 1;

  return {
    id: index + 1,
    question: variantNumber === 1 ? sample.question : `${sample.question} (Variant ${variantNumber})`,
    options: sample.options,
    correctIndex: sample.correctIndex,
  };
});
