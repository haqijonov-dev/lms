import type { Lang } from '../types';

export const dict = {
  brand: { ru: 'LMS', uz: 'LMS' },
  brandSubtitle: { ru: 'Корпоративное обучение', uz: 'Korporativ oʻquv' },
  brand_footer: {
    ru: '© LMS · 2026',
    uz: '© LMS · 2026',
  },

  // Roles
  role_employee: { ru: 'Сотрудник', uz: 'Xodim' },
  role_manager: { ru: 'Руководитель', uz: 'Rahbar' },
  role_admin: { ru: 'Администратор / методист', uz: 'Administrator / metodist' },
  role_admin_short: { ru: 'Админ', uz: 'Admin' },

  // Navigation
  nav_my_courses: { ru: 'Мои курсы', uz: 'Mening kurslarim' },
  nav_catalog: { ru: 'Каталог', uz: 'Katalog' },
  nav_certificates: { ru: 'Сертификаты', uz: 'Sertifikatlar' },
  nav_dashboard: { ru: 'Дашборд', uz: 'Dashboard' },
  nav_employees: { ru: 'Сотрудники', uz: 'Xodimlar' },
  nav_courses: { ru: 'Курсы', uz: 'Kurslar' },
  nav_reports: { ru: 'Отчёты', uz: 'Hisobotlar' },
  nav_ai_import: { ru: 'ИИ-импорт', uz: 'AI-import' },
  nav_question_bank: { ru: 'Банк вопросов', uz: 'Savol banki' },
  nav_org_structure: { ru: 'Оргструктура', uz: 'Org-struktura' },
  nav_methodologies: { ru: 'Методологии', uz: 'Metodologiyalar' },

  section_main: { ru: 'Главное', uz: 'Asosiy' },
  section_content: { ru: 'Контент', uz: 'Kontent' },
  section_management: { ru: 'Управление', uz: 'Boshqaruv' },
  section_personal: { ru: 'Личное', uz: 'Shaxsiy' },

  // Common
  search: { ru: 'Поиск', uz: 'Qidirish' },
  search_courses: { ru: 'Поиск курсов', uz: 'Kurslarni qidirish' },
  all: { ru: 'Все', uz: 'Hammasi' },
  required: { ru: 'Обязательный', uz: 'Majburiy' },
  assigned: { ru: 'Назначен', uz: 'Tayinlangan' },
  recommended: { ru: 'Рекомендован', uz: 'Tavsiya etiladi' },
  completed: { ru: 'Завершён', uz: 'Yakunlangan' },
  overdue: { ru: 'Просрочка', uz: 'Muddati oʻtgan' },
  in_progress: { ru: 'Идёт', uz: 'Davom etmoqda' },
  passed: { ru: 'Сдано', uz: 'Topshirildi' },
  retake: { ru: 'Пересдача', uz: 'Qayta topshirish' },
  not_started: { ru: 'Не начат', uz: 'Boshlanmagan' },
  exam: { ru: 'Экзамен', uz: 'Imtihon' },
  mandatory_short: { ru: 'ОБЯЗ', uz: 'MAJB' },
  exam_short: { ru: 'ЭКЗАМЕН', uz: 'IMTIHON' },

  // Course details
  modules: { ru: 'модулей', uz: 'modul' },
  lessons: { ru: 'уроков', uz: 'dars' },
  hours: { ru: 'часов', uz: 'soat' },
  minutes_short: { ru: 'мин', uz: 'daq' },
  about_course: { ru: 'О курсе', uz: 'Kurs haqida' },
  program: { ru: 'Программа', uz: 'Dastur' },
  start: { ru: 'Начать', uz: 'Boshlash' },
  continue: { ru: 'Продолжить', uz: 'Davom etish' },
  start_lesson: { ru: 'Начать урок', uz: 'Darsni boshlash' },
  next_lesson: { ru: 'Следующий урок', uz: 'Keyingi dars' },
  prev_lesson: { ru: 'Предыдущий', uz: 'Oldingi' },
  finish_lesson: { ru: 'Завершить урок', uz: 'Darsni yakunlash' },
  take_test: { ru: 'Пройти тест', uz: 'Testni topshirish' },
  retake_test: { ru: 'Пересдать', uz: 'Qayta topshirish' },
  course_author: { ru: 'Автор курса', uz: 'Kurs muallifi' },
  program_after_publish: {
    ru: 'Программа будет доступна после публикации курса.',
    uz: 'Dastur kurs nashr qilingach mavjud boʻladi.',
  },
  deadline: { ru: 'Дедлайн', uz: 'Muddat' },
  whats_inside: { ru: 'Что внутри', uz: 'Ichidagi' },
  feat_videos: { ru: 'Видео-уроки', uz: 'Video-darslar' },
  feat_materials: { ru: 'Конспекты и материалы', uz: 'Konspekt va materiallar' },
  feat_quiz: { ru: 'Проверка знаний', uz: 'Bilim tekshiruvi' },
  feat_certificate: { ru: 'Сертификат при сдаче', uz: 'Topshirgan holda sertifikat' },
  course_lessons: { ru: 'Уроки курса', uz: 'Kurs darslari' },
  lesson_outline: { ru: 'Конспект урока', uz: 'Dars konspekti' },

  // AI Tutor
  ai_tutor: { ru: 'ИИ-наставник', uz: 'AI-mentor' },
  ai_tutor_hint: {
    ru: 'Задайте вопрос по материалам курса',
    uz: 'Kurs materiallari boʻyicha savol bering',
  },
  ai_tutor_placeholder: { ru: 'Что хотите уточнить?', uz: 'Nimani aniqlamoqchisiz?' },
  ai_tutor_welcome: {
    ru: 'Здравствуйте! Я могу ответить на вопросы по этому уроку — я опираюсь только на материалы курса и сошлюсь на нужную секцию.',
    uz: 'Salom! Men shu dars boʻyicha savollarga javob bera olaman — faqat kurs materiallariga tayanaman va kerakli boʻlimga havola qilaman.',
  },
  ai_tutor_demo_answer: {
    ru: 'По материалам урока: ответ должен опираться на пункт 2.1 «Порядок проверки оборудования». В разделе подробно описаны действия оператора при обнаружении неисправности — рекомендую перечитать.',
    uz: 'Dars materiallari boʻyicha: javob 2.1 «Asbob-uskunalarni tekshirish tartibi» bandiga tayanishi kerak. Boʻlimda operatorning nosozlik aniqlanganda harakatlari batafsil yozilgan — qayta oʻqishni tavsiya etaman.',
  },
  send: { ru: 'Отправить', uz: 'Yuborish' },

  // Lesson body demo
  lesson_body_intro: {
    ru: 'В этом уроке рассмотрим ключевые принципы работы с системой. Платформа собрала конспект из загруженных документов с помощью AI Course Generation — материал структурирован в логические блоки.',
    uz: 'Ushbu darsda tizim bilan ishlash asosiy tamoyillarini koʻrib chiqamiz. Platforma AI Course Generation yordamida yuklangan hujjatlardan konspekt tuzdi — material mantiqiy bloklarga tartiblangan.',
  },
  lesson_body_h1: { ru: 'Основные принципы', uz: 'Asosiy tamoyillar' },
  lesson_body_p1: {
    ru: 'Перед началом работы оператор обязан проверить состояние оборудования по чек-листу. В случае обнаружения нештатной ситуации — немедленно сообщить мастеру участка.',
    uz: 'Ish boshlashdan oldin operator chek-list boʻyicha asbob-uskunalar holatini tekshirishi shart. Favqulodda holat aniqlanganda — darhol uchastka ustasiga xabar berish lozim.',
  },
  lesson_body_h2: { ru: 'Порядок действий', uz: 'Harakatlar tartibi' },
  lesson_body_p2: {
    ru: '2.1 Проверить наличие СИЗ. 2.2 Провести визуальный осмотр. 2.3 Зафиксировать показания счётчиков. 2.4 Подписать сменное задание.',
    uz: '2.1 SIZ mavjudligini tekshirish. 2.2 Vizual koʻrik oʻtkazish. 2.3 Hisoblagich koʻrsatkichlarini yozish. 2.4 Smena topshirigʻini imzolash.',
  },

  // Manager dashboard
  enterprise_overview: {
    ru: 'Обзор по предприятию',
    uz: 'Korxona boʻyicha umumiy koʻrinish',
  },
  manager_subtitle: {
    ru: 'Кто из сотрудников какие курсы прошёл, где «провалы», какие подразделения отстают. Drill-in до конкретного сотрудника.',
    uz: 'Qaysi xodimlar qaysi kurslarni topshirgan, qayerda «yetishmovchilik», qaysi boʻlinmalar orqada qolyapti. Aniq xodimgacha drill-in.',
  },
  quarter_short: { ru: 'квартал', uz: 'chorak' },
  active_courses: { ru: 'Активных курсов', uz: 'Faol kurslar' },
  assigned_total: { ru: 'Назначено', uz: 'Tayinlangan' },
  completion_rate: { ru: 'Уровень освоения', uz: 'Oʻzlashtirish darajasi' },
  failed_count: { ru: '«Проваленные»', uz: 'Topshirilmaganlar' },
  staff_pct: { ru: 'штата', uz: 'shtatdan' },
  attention: { ru: 'внимание', uz: 'eʻtibor' },
  per_quarter: { ru: 'за квартал', uz: 'chorak ichida' },
  completion_by_department: {
    ru: 'Завершённость по подразделениям',
    uz: 'Boʻlinmalar boʻyicha yakunlanganlik',
  },
  all_courses_quarter: { ru: 'все курсы · квартал', uz: 'barcha kurslar · chorak' },
  people_short: { ru: 'чел', uz: 'kishi' },
  top_employees: { ru: 'Топ сотрудников', uz: 'Eng yaxshi xodimlar' },
  assigned_this_week: { ru: 'Назначено за неделю', uz: 'Hafta davomida tayinlangan' },
  d_safety: { ru: 'Безопасность труда', uz: 'Mehnat xavfsizligi' },
  d_erp: { ru: 'ERP «Производство»', uz: 'ERP «Ishlab chiqarish»' },
  d_computer: { ru: 'Компьютерная грамотность', uz: 'Kompyuter savodxonligi' },
  d_ai: { ru: 'ИИ-грамотность', uz: 'AI savodxonligi' },

  // Employee details
  course: { ru: 'Курс', uz: 'Kurs' },
  progress: { ru: 'Прогресс', uz: 'Progress' },
  score: { ru: 'Балл', uz: 'Ball' },
  finished: { ru: 'Завершён', uz: 'Yakunlangan' },
  status: { ru: 'Статус', uz: 'Holat' },
  average_score: { ru: 'средний балл', uz: 'oʻrtacha ball' },
  required_short: { ru: 'Обязательные', uz: 'Majburiy' },
  assignments: { ru: 'Назначенные курсы', uz: 'Tayinlangan kurslar' },
  experience_label: { ru: 'стаж', uz: 'staj' },
  tab_progress: { ru: 'Прогресс', uz: 'Progress' },
  tab_tests: { ru: 'Тесты', uz: 'Testlar' },
  write: { ru: 'Написать', uz: 'Yozish' },
  backend_pending: {
    ru: 'Раздел в подключении к бэкенду.',
    uz: 'Boʻlim bekend bilan ulanmoqda.',
  },

  // Manager employees
  manager_employees_subtitle: {
    ru: 'Сотрудники моего подразделения и их прогресс по курсам.',
    uz: 'Mening boʻlinmamdagi xodimlar va ularning kurslardagi progresi.',
  },
  all_departments: { ru: 'Все подразделения', uz: 'Barcha boʻlinmalar' },
  department: { ru: 'Подразделение', uz: 'Boʻlinma' },
  employee: { ru: 'Сотрудник', uz: 'Xodim' },
  manager_courses_subtitle: {
    ru: 'Курсы, активные в моём подразделении.',
    uz: 'Mening boʻlinmamda faol kurslar.',
  },
  category: { ru: 'Категория', uz: 'Kategoriya' },
  avg_completion: { ru: 'Средняя завершённость', uz: 'Oʻrtacha tugatish' },
  rating: { ru: 'Рейтинг', uz: 'Reyting' },

  // Reports
  reports_subtitle: {
    ru: 'Готовые отчёты с выгрузкой в Excel и CSV.',
    uz: 'Excel va CSV ga yuklab olinadigan tayyor hisobotlar.',
  },
  report_completion: { ru: 'Завершённость курсов', uz: 'Kurslar yakunlanganligi' },
  report_completion_desc: {
    ru: 'По подразделениям, должностям и группам',
    uz: 'Boʻlinma, lavozim va guruhlar boʻyicha',
  },
  report_overdue: { ru: 'Просроченные дедлайны', uz: 'Muddati oʻtgan dedlaynlar' },
  report_overdue_desc: {
    ru: 'Сотрудники с просрочкой по обязательным курсам',
    uz: 'Majburiy kurslar boʻyicha kechikkan xodimlar',
  },
  report_scores: { ru: 'Распределение баллов', uz: 'Ballar taqsimoti' },
  report_scores_desc: {
    ru: 'Распределение оценок за тесты и экзамены',
    uz: 'Test va imtihon baholarining taqsimoti',
  },
  report_summary: { ru: 'Сводка по сотрудникам', uz: 'Xodimlar boʻyicha umumlashma' },
  report_summary_desc: {
    ru: 'Все назначения и результаты по сотрудникам',
    uz: 'Xodimlar boʻyicha barcha tayinlanish va natijalar',
  },
  period_q3_2026: { ru: 'III квартал 2026', uz: '2026-yil III chorak' },
  period_q2_2026: { ru: 'II квартал 2026', uz: '2026-yil II chorak' },
  period_year_2026: { ru: '2026 год', uz: '2026-yil' },

  // Admin import
  import_doc_title: {
    ru: 'Перетаскиваете документы — получаете структуру курса',
    uz: 'Hujjatlarni tortib tashlaysiz — kurs strukturasini olasiz',
  },
  import_doc_subtitle: {
    ru: 'Слева — список загруженных файлов. Справа — структура курса, извлечённая ИИ.',
    uz: 'Chap tomonda — yuklangan fayllar roʻyxati. Oʻng tomonda — AI tomonidan ajratilgan kurs strukturasi.',
  },
  new_course: { ru: 'Новый курс', uz: 'Yangi kurs' },
  drop_documents: { ru: 'Перетащите документы', uz: 'Hujjatlarni tortib tashlang' },
  supported_formats: {
    ru: 'PDF · Word · PowerPoint · Confluence · HTML',
    uz: 'PDF · Word · PowerPoint · Confluence · HTML',
  },
  ai_extracted_structure: {
    ru: 'ИИ извлёк структуру курса',
    uz: 'AI kurs strukturasini ajratib oldi',
  },
  draft: { ru: 'Черновик', uz: 'Qoralama' },
  processing: { ru: 'Обработка', uz: 'Ishlanmoqda' },
  publish: { ru: 'Опубликовать', uz: 'Nashr qilish' },
  regenerate: { ru: 'Регенерировать', uz: 'Qayta yaratish' },
  add_module: { ru: 'Добавить модуль', uz: 'Modul qoʻshish' },
  upload_more: { ru: 'Добавить файл', uz: 'Fayl qoʻshish' },
  step_upload: { ru: 'Загрузка документов', uz: 'Hujjatlar yuklash' },
  step_ai_parse: { ru: 'ИИ-разбор', uz: 'AI tahlili' },
  step_edit: { ru: 'Правка', uz: 'Tahrirlash' },
  step_assign: { ru: 'Назначение', uz: 'Tayinlash' },
  step_publish: { ru: 'Публикация', uz: 'Nashr qilish' },
  publish_one_click_title: {
    ru: 'Дальше — публикация одной кнопкой.',
    uz: 'Keyingisi — bir tugmali nashr.',
  },
  publish_one_click_body: {
    ru: 'Администратор пробегает по модулям, правит формулировки, проверяет вопросы. Готовый курс назначается на подразделение/группу.',
    uz: 'Administrator modullarni koʻrib chiqadi, formulirovkalarni tahrirlaydi, savollarni tekshiradi. Tayyor kurs boʻlinma/guruhga tayinlanadi.',
  },

  // Catalog filters
  filter_required: { ru: 'Только обязательные', uz: 'Faqat majburiylar' },
  filter_in_progress: { ru: 'В процессе', uz: 'Jarayonda' },
  filter_completed: { ru: 'Завершённые', uz: 'Yakunlanganlar' },

  // MyCourses summary
  welcome_back: { ru: 'Добро пожаловать', uz: 'Xush kelibsiz' },
  my_courses_subtitle: {
    ru: 'Личный кабинет — каталог назначенных и рекомендованных курсов, ваш прогресс и дедлайны.',
    uz: 'Shaxsiy kabinet — tayinlangan va tavsiya etilgan kurslar katalogi, sizning progresingiz va muddatlaringiz.',
  },
  summary_mandatory: { ru: 'Обязательных', uz: 'Majburiy' },
  summary_in_progress: { ru: 'В процессе', uz: 'Jarayonda' },
  summary_completed: { ru: 'Завершено', uz: 'Yakunlangan' },
  summary_total: { ru: 'Всего', uz: 'Jami' },
  courses_count_short: { ru: 'курсов', uz: 'kurs' },

  // Catalog
  catalog_title: { ru: 'Каталог курсов', uz: 'Kurslar katalogi' },
  catalog_subtitle: {
    ru: 'Все доступные курсы предприятия. Можно записаться самостоятельно на рекомендованные.',
    uz: 'Korxonaning barcha mavjud kurslari. Tavsiya etilganlarga mustaqil yozilish mumkin.',
  },

  // Empty / misc
  loading: { ru: 'Загрузка…', uz: 'Yuklanmoqda…' },
  empty_courses: { ru: 'Курсы не найдены', uz: 'Kurslar topilmadi' },
  back: { ru: 'Назад', uz: 'Orqaga' },
  save: { ru: 'Сохранить', uz: 'Saqlash' },
  cancel: { ru: 'Отмена', uz: 'Bekor qilish' },
  more: { ru: 'Подробнее', uz: 'Batafsil' },
  or: { ru: 'или', uz: 'yoki' },

  // Login
  login_title: { ru: 'Вход в LMS', uz: 'LMS ga kirish' },
  login_subtitle: {
    ru: 'Введите учётные данные или продолжите как демо-пользователь',
    uz: 'Hisob maʻlumotlarini kiriting yoki demo-foydalanuvchi sifatida davom eting',
  },
  login_hero_title_a: { ru: 'Корпоративная LMS', uz: 'Korporativ LMS' },
  login_hero_title_b: { ru: 'для эпохи ИИ', uz: 'AI davri uchun' },
  login_hero_body: {
    ru: 'ИИ-импорт документов превращает PDF, Word и презентации в курсы за часы. On-premise, отчётность для руководства, оргструктура — из коробки.',
    uz: 'AI orqali hujjat importi PDF, Word va prezentatsiyalarni soatlar ichida kursga aylantiradi. On-premise, rahbariyat uchun hisobot, org-struktura — qutidan.',
  },
  login_feat_a: {
    ru: 'AI Course Generation · 6 типов вопросов · AI Tutor',
    uz: 'AI Course Generation · 6 turdagi savol · AI Tutor',
  },
  login_feat_b: {
    ru: 'Дашборд по предприятию · drill-in до сотрудника',
    uz: 'Korxona boʻyicha dashboard · xodimgacha drill-in',
  },
  login_feat_c: {
    ru: 'On-premise · AES-256 · аудит-лог · SSO/AD',
    uz: 'On-premise · AES-256 · audit-log · SSO/AD',
  },
  email: { ru: 'Электронная почта', uz: 'Elektron pochta' },
  password: { ru: 'Пароль', uz: 'Parol' },
  sign_in: { ru: 'Войти', uz: 'Kirish' },
  continue_as_demo: { ru: 'Демо-вход', uz: 'Demo-kirish' },
  sso_with: { ru: 'Войти через', uz: 'Kirish' },

  // Quiz
  quiz_title: { ru: 'Проверка знаний', uz: 'Bilim tekshiruvi' },
  question: { ru: 'Вопрос', uz: 'Savol' },
  of: { ru: 'из', uz: '/' },
  submit_answer: { ru: 'Ответить', uz: 'Javob berish' },
  finish_quiz: { ru: 'Завершить тест', uz: 'Testni yakunlash' },
  quiz_passed: { ru: 'Тест пройден', uz: 'Test topshirildi' },
  quiz_failed: { ru: 'Тест не пройден', uz: 'Test topshirilmadi' },
  your_score: { ru: 'Ваш результат', uz: 'Sizning natijangiz' },
  select_all_correct: {
    ru: 'Выберите все правильные ответы.',
    uz: 'Barcha toʻgʻri javoblarni tanlang.',
  },

  // Certificates
  certificate: { ru: 'Сертификат', uz: 'Sertifikat' },
  issued_at: { ru: 'Выдан', uz: 'Berilgan sana' },
  download: { ru: 'Скачать', uz: 'Yuklab olish' },
  certificates_subtitle: {
    ru: 'Документы об успешном прохождении курсов и аттестаций',
    uz: 'Kurslar va attestatsiyalarni muvaffaqiyatli tugatish hujjatlari',
  },

  // Common verbs
  view: { ru: 'Открыть', uz: 'Ochish' },
  edit: { ru: 'Редактировать', uz: 'Tahrirlash' },
  delete: { ru: 'Удалить', uz: 'Oʻchirish' },
  assign: { ru: 'Назначить', uz: 'Tayinlash' },
  profile: { ru: 'Профиль', uz: 'Profil' },
  help: { ru: 'Помощь', uz: 'Yordam' },
  logout: { ru: 'Выйти', uz: 'Chiqish' },
  notifications: { ru: 'Уведомления', uz: 'Bildirishnomalar' },
  dev_role_switch: { ru: 'Dev: переключение роли', uz: 'Dev: rolni almashtirish' },

  // Sidebar widget
  sidebar_ai_widget: { ru: 'PDF · DOCX · PPTX → курс', uz: 'PDF · DOCX · PPTX → kurs' },

  // Admin courses / employees / etc
  admin_courses_subtitle: {
    ru: 'Управление каталогом курсов: создание, импорт, публикация, назначения.',
    uz: 'Kurslar katalogini boshqarish: yaratish, import, nashr, tayinlash.',
  },
  modules_lessons: { ru: 'Модули/Уроки', uz: 'Modul/Dars' },
  author: { ru: 'Автор', uz: 'Muallif' },
  ai_generation: { ru: 'ИИ-генерация', uz: 'AI generatsiya' },
  basic: { ru: 'Основное', uz: 'Asosiy' },
  modules_and_lessons: { ru: 'Модули и уроки', uz: 'Modul va darslar' },
  questions: { ru: 'Вопросы', uz: 'Savollar' },
  assignments_tab: { ru: 'Назначения', uz: 'Tayinlashlar' },
  settings: { ru: 'Настройки', uz: 'Sozlamalar' },
  course_title: { ru: 'Название курса', uz: 'Kurs nomi' },
  short_description: { ru: 'Краткое описание', uz: 'Qisqa tavsif' },
  description: { ru: 'Описание', uz: 'Tavsif' },
  duration_h: { ru: 'Длительность (ч)', uz: 'Davomiyligi (s)' },
  tags: { ru: 'Теги', uz: 'Teglar' },
  mandatory_course: { ru: 'Обязательный курс', uz: 'Majburiy kurs' },
  issue_certificate: { ru: 'Выдавать сертификат', uz: 'Sertifikat berish' },
  add_lesson: { ru: 'Добавить урок', uz: 'Dars qoʻshish' },

  // Methodologies
  methodologies_subtitle: {
    ru: 'Готовые методологии «из коробки»: пакеты курсов, которые загружаются одной командой.',
    uz: '«Qutidan» tayyor metodologiyalar: bir buyruq bilan yuklanadigan kurs paketlari.',
  },
  meth_computer: { ru: 'Компьютерная грамотность', uz: 'Kompyuter savodxonligi' },
  meth_ai: { ru: 'ИИ-грамотность', uz: 'AI savodxonligi' },
  meth_office: { ru: 'Офисные программы', uz: 'Ofis dasturlari' },
  meth_security: { ru: 'Безопасная работа в сети', uz: 'Tarmoqda xavfsiz ishlash' },
  install_pack: { ru: 'Загрузить пакет', uz: 'Paketni yuklash' },

  // QuestionBank
  question_bank_subtitle: {
    ru: '6 типов вопросов · регулировка сложности · защита от рандомного угадывания',
    uz: '6 turdagi savol · qiyinchilikni boshqarish · tasodifiy taxminga qarshi himoya',
  },
  all_types: { ru: 'Все типы', uz: 'Barcha turlar' },
  question_label: { ru: 'Вопрос', uz: 'Savol' },
  type: { ru: 'Тип', uz: 'Turi' },
  difficulty: { ru: 'Сложность', uz: 'Qiyinligi' },
  options_count_label: { ru: 'вариантов', uz: 'variant' },
  new_question: { ru: 'Новый вопрос', uz: 'Yangi savol' },

  // OrgStructure
  org_subtitle: {
    ru: 'Многоуровневая оргструктура предприятия. Подразделения, должности, группы.',
    uz: 'Korxonaning koʻp darajali tashkiliy strukturasi. Boʻlinmalar, lavozimlar, guruhlar.',
  },
  sync_1c: { ru: 'Синхронизация 1С:ЗУП', uz: '1C:ZUP bilan sinxronlash' },
  add_department: { ru: 'Подразделение', uz: 'Boʻlinma' },

  // Admin employees
  admin_employees_subtitle: {
    ru: 'Все сотрудники предприятия. Импорт из 1С:ЗУП / AD.',
    uz: 'Korxonaning barcha xodimlari. 1C:ZUP / AD dan import.',
  },
  import_csv: { ru: 'Импорт CSV', uz: 'CSV import' },
  position: { ru: 'Должность', uz: 'Lavozim' },
  all_roles: { ru: 'Все роли', uz: 'Barcha rollar' },

  // Misc small
  yes: { ru: 'Да', uz: 'Ha' },
  no: { ru: 'Нет', uz: 'Yoʻq' },
} as const;

export type DictKey = keyof typeof dict;

export function tr(key: DictKey, lang: Lang): string {
  const entry = dict[key];
  if (!entry) return key;
  return entry[lang] ?? entry.ru ?? key;
}
