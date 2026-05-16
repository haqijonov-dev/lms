import type { Question } from '../types';

// TODO[backend]: GET /api/courses/:id/quiz/:quizId — список вопросов
//                POST /api/quiz/:id/submit         — отправка ответов и оценка
export const sampleQuiz: Question[] = [
  {
    id: 'q1',
    type: 'multiple_choice',
    title: {
      ru: 'Что обязательно проверить перед запуском линии?',
      uz: 'Liniyani ishga tushirishdan oldin nimani albatta tekshirish kerak?',
    },
    options: {
      ru: [
        'Наличие СИЗ у оператора',
        'Включение фонового освещения',
        'Уровень кофе в кофемашине',
        'Цвет занавесок в цеху',
      ],
      uz: [
        'Operatorda SIZ borligi',
        'Fon yoritgichini yoqish',
        'Kofe mashinasidagi kofe darajasi',
        'Sexdagi pardalar rangi',
      ],
    },
    correctIndex: 0,
    difficulty: 'easy',
  },
  {
    id: 'q2',
    type: 'multiple_answer',
    title: {
      ru: 'Какие документы относятся к производственному циклу? (несколько ответов)',
      uz: 'Qaysi hujjatlar ishlab chiqarish sikliga taalluqli? (bir nechta javob)',
    },
    options: {
      ru: ['Сменное задание', 'Акт инвентаризации', 'Приказ о премировании', 'Маршрутная карта'],
      uz: [
        'Smena topshirigʻi',
        'Inventarizatsiya dalolatnomasi',
        'Mukofotlash haqida buyruq',
        'Marshrut kartasi',
      ],
    },
    correctIndexes: [0, 1, 3],
    difficulty: 'medium',
  },
  {
    id: 'q3',
    type: 'multiple_choice',
    title: {
      ru: 'В случае срабатывания аварийной сигнализации оператор обязан…',
      uz: 'Favqulodda signalizatsiya ishga tushganda operator …',
    },
    options: {
      ru: [
        'Дописать смену и доложить',
        'Немедленно остановить оборудование',
        'Позвонить родственникам',
        'Сделать селфи на фоне сирены',
      ],
      uz: [
        'Smenani tugatib, xabar berish',
        'Asbob-uskunalarni darhol toʻxtatish',
        'Qarindoshlariga qoʻngʻiroq qilish',
        'Sirena fonida selfi olish',
      ],
    },
    correctIndex: 1,
    difficulty: 'easy',
  },
  {
    id: 'q4',
    type: 'multiple_choice',
    title: {
      ru: 'Сколько модулей включает курс по технике безопасности?',
      uz: 'Texnika xavfsizligi kursi nechta modulni oʻz ichiga oladi?',
    },
    options: { ru: ['3', '4', '5', '7'], uz: ['3', '4', '5', '7'] },
    correctIndex: 2,
    difficulty: 'medium',
  },
  {
    id: 'q5',
    type: 'multiple_answer',
    title: {
      ru: 'Признаки расхождения при инвентаризации:',
      uz: 'Inventarizatsiyadagi tafovut belgilari:',
    },
    options: {
      ru: ['Излишек по складу', 'Недостача по позиции', 'Запись «без изменений»', 'Пересорт'],
      uz: [
        'Omborda ortiqcha',
        'Pozitsiya boʻyicha kamomad',
        '«Oʻzgarishsiz» yozuv',
        'Qayta saralash',
      ],
    },
    correctIndexes: [0, 1, 3],
    difficulty: 'hard',
  },
];
