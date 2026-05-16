# LMS — Corporate LMS (MVP prototype)

Korporativ o'qitish platformasining frontend MVP prototipi. 3 rol uchun UI yig'ilgan: **Xodim**, **Rahbar**, **Admin / Metodist**.

> Bekend ulanadigan barcha joylar kodda `// TODO[backend]: ...` izoh bilan belgilangan.

---

## Stack

- **Vite + React 18 + TypeScript**
- **MUI v5** (`@mui/material`) + **Material Icons** (`@mui/icons-material`)
- **React Router v6**
- Custom i18n hook (RU / UZ) — kutubxonasiz
- Mock data + localStorage (auth, lang)

---

## Ranglar palitrasi (template emas)

| Ro'l        | Hex       | MUI key            |
| ----------- | --------- | ------------------ |
| Primary     | `#0F766E` | teal-700           |
| Secondary   | `#4F46E5` | indigo-600         |
| Success     | `#16A34A` | green-600          |
| Warning     | `#F59E0B` | amber-500          |
| Error       | `#DC2626` | red-600            |
| Background  | `#F8FAFC` | slate-50           |
| Text        | `#0F172A` | slate-900          |

---

## Ishga tushirish

```bash
# 1. Bog'liqliklarni o'rnatish
npm install

# 2. Dev-serverni ishga tushirish
npm run dev
# → http://localhost:5173

# 3. Production build
npm run build && npm run preview

# 4. Type-check
npm run lint
```

---

## Vercel'ga deploy

Loyha **Vercel** uchun tayyor — `vercel.json` da SPA rewrites va cache header'lar sozlangan.

**1-usul: Vercel Dashboard orqali (eng oson)**
1. https://vercel.com → **Add New → Project**
2. GitHub repo'ni import qiling (`haqijonov-dev/lms`)
3. Framework Vercel avtomatik aniqlaydi (Vite) — sozlamalar avtomatik:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. **Deploy** tugmasini bosing — 1-2 daqiqada `*.vercel.app` domeni tayyor

**2-usul: Vercel CLI orqali**

```bash
npm i -g vercel
vercel login
vercel        # preview deploy
vercel --prod # production
```

**Tarmoq strategiyasi:** `main` branch'ga push qilingan har bir commit avtomatik **production**'ga, boshqa branch'lar **preview** URL'ga deploy bo'ladi.

**SPA routing:** `vercel.json` dagi `rewrites` qoidasi React Router yo'llari (`/employee/...`, `/admin/...` va h.k.) `index.html` ga yo'naltirilishini ta'minlaydi — refresh qilganda 404 bo'lmaydi.

---

## Demo kirish

Login sahifasida pastdagi **"Демо-вход"** tugmasini bosing yoki istalgan email/parol kiriting. Yuqorida 3 rolni tanlash mumkin: **Xodim / Rahbar / Admin**.

Topbar'dagi switcher orqali rolni real vaqtda almashtirish mumkin (dev-rejim — bekend ulanganda olib tashlanadi).

---

## Sahifalar xaritasi

### Xodim (`/employee/...`)
- `my-courses` — tayinlangan kurslar katalogi, filtrlar (majburiy / jarayonda / yakunlangan)
- `catalog` — barcha kurslar, tag-filtr
- `courses/:id` — kurs sahifasi (tavsif + dastur)
- `courses/:id/lessons/:lessonId` — dars (video + konspekt + **AI Tutor chat**)
- `courses/:id/quiz` — assessment (multiple choice / multiple answer, ball, taymer chip)
- `certificates` — sertifikatlar to'plami

### Rahbar (`/manager/...`)
- `dashboard` — 4 KPI + bo'linmalar progress + top xodimlar
- `employees` — xodimlar jadvali (qidiruv, filtrlar)
- `employees/:id` — drill-in kartochka (oргstruktura, tabs: tayinlash/progress/test/sertifikat)
- `courses` — kurslar bo'yicha o'rtacha statistika
- `reports` — Excel/CSV eksport kartochkalari

### Admin / Metodist (`/admin/...`)
- `import` — **AI Course Generation** (drag&drop fayllar → modullar) — asosiy fitcha
- `courses` — kurslar CRUD jadvali
- `courses/:id/edit` — kurs editor (asosiy / modullar / vopros / tayinlash)
- `methodologies` — tayyor o'quv paketlari
- `questions` — savol banki (6 turdagi, qiyinlik)
- `employees` — barcha xodimlar
- `org` — daraxtli oгrstruktura

---

## Loyha tuzilishi

```
src/
├── components/        # Layout, Sidebar, Topbar, CourseCard, KpiCard, StatusChip, ...
├── context/           # AuthContext (mock), LangContext (RU/UZ)
├── i18n/locales.ts    # 100+ kalit, RU/UZ
├── mocks/             # courses, employees, departments, questions, users
├── pages/
│   ├── Login.tsx
│   ├── employee/      # MyCourses, Catalog, CourseDetail, LessonView, Quiz, Certificates
│   ├── manager/       # Dashboard, Employees, EmployeeDetail, Courses, Reports
│   └── admin/         # AiImport, Courses, CourseEditor, Methodologies, QuestionBank, OrgStructure, Employees
├── theme.ts           # MUI theme (teal + indigo)
├── types.ts           # Course, Employee, Department, Question, ...
├── App.tsx            # Routing + ProtectedRoute
├── main.tsx           # Entrypoint (Theme/Auth/Lang providers)
└── styles.css
```

---

## Bekend integratsiya nuqtalari

Quyidagi joylarda `TODO[backend]:` markeri qo'yilgan:

| Joy                                      | Endpoint (taklif)                              |
| ---------------------------------------- | ---------------------------------------------- |
| `src/context/AuthContext.tsx`            | `POST /api/auth/login` + `GET /api/me`         |
| `src/pages/Login.tsx`                    | SSO (AD/OAuth)                                 |
| `src/mocks/courses.ts`                   | `GET /api/courses`, `GET /api/courses/:id`     |
| `src/pages/employee/MyCourses.tsx`       | `GET /api/me/courses?filter=:filter`           |
| `src/pages/employee/Quiz.tsx`            | `POST /api/quiz/:id/submit`                    |
| `src/pages/employee/LessonView.tsx`      | `POST /api/ai/tutor/ask` (γ AI Tutor)          |
| `src/pages/employee/Certificates.tsx`    | `GET /api/me/certificates`, PDF download       |
| `src/pages/admin/AiImport.tsx`           | `POST /api/admin/uploads`, `POST /api/admin/ai/course-generate` (α AI Course Generation) |
| `src/pages/admin/CourseEditor.tsx`       | CRUD `/api/admin/courses/:id`                  |
| `src/pages/admin/OrgStructure.tsx`       | `POST /api/admin/org/sync` (1C / AD)           |
| `src/pages/admin/Methodologies.tsx`      | `POST /api/admin/methodologies/:pack/install`  |
| `src/pages/manager/Reports.tsx`          | `GET /api/reports/:id?period=:period`          |
| `src/mocks/employees.ts`                 | `GET /api/employees`, `GET /api/employees/:id` |

---

## AI fichalar (UI da ko'rsatilgan)

PDF dagi 6 ta nomlangan fitcha — barchasi UI da ifodalangan:

- **α AI Course Generation** — Admin → AI Import (asosiy ekran)
- **β AI Knowledge Checks** — Quiz + Admin → Question Bank
- **γ AI Tutor** — Employee → LessonView (o'ng panel chat)
- **δ AI Translation & Voiceover** — RU/UZ til almashtirgich, audio-control'lar
- **ε AI Rating Summary** — Manager → Courses (rating ustuni)
- **ζ AI Recommendations** — Employee → Catalog (tavsiya etilgan teg)

---

## Eslatma

Bu **frontend-only** prototip — barcha ma'lumotlar mock, hech qanday backend talab qilinmaydi. Real loyhaga o'tkazganda barcha `TODO[backend]:` markerlar bo'yicha yurib chiqing.
