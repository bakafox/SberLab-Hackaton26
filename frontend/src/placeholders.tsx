/* eslint-disable antfu/consistent-list-newline */

import type { AnyProject, ProjectFull, ProjectPublic } from './types/projects'
import type { UserData } from './types/users'

// ВСЕ ФУКНЦИИ НИЖЕ ИМИМТИРУЮТ ОБРАЩЕНИЯ К API БЭКЕНДА, С КОТОРЫМ
// МЫ НЕ УСПЕЛИ ВЫПОЛНИТЬ СВЯЗЫВАНИЕ (К ТОМУ ЖЕ, МНОГИЕ ИЗ НИХ ЕЩЁ
// ПРОСТО НЕ РЕАЛИЗОВАНЫ НА СТОРОНЕ САМОГО БЭКЕНДА)!!!

export function getMyUserData(): UserData {
    return {
        id: 0,
        email: 'superdupermail@g.nsu.ru',
        name: 'Владимир Чеховский',
        bio: '<h1 color="green">Hello World!</h1> <p>Это пример биографии студента, поддерживается ввод HTML.</p>',
        role: 'admin', // <-- Измени на student, чтобы лишиться всех прав! ^_^
        specs: [
            'TypeScript', 'JavaScript', 'Machine Learning',
        ],
    }
}

// Далее максимально абстрактно реализован список типа проектов, суть в том,
// что по факту это всё одни и те же проекты, но пользоателю-участнику проекта
// информации видно немного больше, чем просто случайному пользователю.

interface ProjectForPlaceholder extends ProjectFull {
    isMember: boolean,
}

function genActivityMap(n: number, a: number, r: number): number[] {
    const result: number[] = []

    for (let i = 0; i < n; i++) {
        const dayInPeriod = i % 7
        const t = (dayInPeriod < 2 ? (dayInPeriod + 1.5) : dayInPeriod) / 7

        const base = (dayInPeriod >= 7 - 2) ? 0.04 : Math.sqrt(t)
        const noise = (Math.random() - 0.5) * r

        const value = Math.max(0, Math.min((base * a + noise), 0.9899))
        result.push(value)
    }

    return result
}

const allTheProjects: ProjectForPlaceholder[] = [
    {
        id: 1,
        name: 'Платформа учёта студенческих проектов',
        description: '<p>Веб-приложение для управления учебными и внеучебными проектами: команды, роли, дедлайны, активность.</p>',
        specsNeeded: ['TypeScript', 'React.js', 'Node.js', 'PostgreSQL'],
        activityMap: genActivityMap(28, 0.7, 0.5),
        linkGL: 'https://gitlab.com/university/projects-platform',
        linkTG: 'https://t.me/projects_platform',
        linksEtc: [],
        members: 18,
        requests: 1,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: true,
    },
    {
        id: 2,
        name: 'Telegram-бот для расписаний',
        description: '<p>Бот показывает расписание занятий, аудитории и изменения в реальном времени.</p>',
        specsNeeded: ['Python', 'Telegram API'],
        activityMap: genActivityMap(28, 0.5, 0.6),
        linkGL: 'https://gitlab.com/edu/bot-schedule',
        linkTG: 'https://t.me/schedule_helper_bot',
        linksEtc: [],
        members: 6,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 3,
        name: 'Система умного общежития',
        description: '<p>IoT-система для мониторинга потребления электроэнергии и температуры в комнатах.</p>',
        specsNeeded: ['C++', 'Linux', 'IoT', 'MQTT'],
        activityMap: genActivityMap(28, 0.3, 0.9),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 9,
        requests: 2,
        isArchived: false,
        isForDiploma: true,
        isPendingReq: true,
        isMember: false,
    },
    {
        id: 4,
        name: 'Агрегатор вакансий для студентов',
        description: '<p>Сервис для поиска стажировок и part-time вакансий с фильтрами и рекомендациями.</p>',
        specsNeeded: ['JavaScript', 'Vue.js', 'Node.js', 'MongoDB'],
        activityMap: genActivityMap(28, 0.7, 1.3),
        linkGL: 'https://gitlab.com/startups/student-jobs',
        linkTG: '',
        linksEtc: ['https://studentjobs.example.com'],
        members: 22,
        requests: 7,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: true,
    },
    {
        id: 5,
        name: 'Чат-приложение для учебных групп',
        description: '<p>Минималистичный мессенджер с каналами, файлами и уведомлениями.</p>',
        specsNeeded: ['Kotlin', 'Android', 'Firebase'],
        activityMap: genActivityMap(28, 0.4, 1.7),
        linkGL: '',
        linkTG: 'https://t.me/study_chat_app',
        linksEtc: [],
        members: 11,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: true,
        isMember: false,
    },
    {
        id: 6,
        name: 'Автоматизация лабораторных работ',
        description: '<p>Система проверки и приёма лабораторных заданий с автотестами.</p>',
        specsNeeded: ['Python', 'Docker', 'Linux'],
        activityMap: genActivityMap(28, 0.8, 0.4),
        linkGL: 'https://gitlab.com/edu/lab-autocheck',
        linkTG: '',
        linksEtc: [],
        members: 15,
        requests: 6,
        isArchived: false,
        isForDiploma: true,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 7,
        name: 'Онлайн-доска для командной работы',
        description: '<p>Совместная доска с карточками, комментариями и историей изменений.</p>',
        specsNeeded: ['TypeScript', 'React.js', 'WebSocket'],
        activityMap: genActivityMap(28, 0.7, 0.7),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 8,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 8,
        name: 'Учебный компилятор языка',
        description: '<p>Реализация простого компилятора для учебного языка программирования.</p>',
        specsNeeded: ['C', 'LLVM'],
        activityMap: genActivityMap(28, 0.3, 1.8),
        linkGL: 'https://gitlab.com/compilers/student-lang',
        linkTG: '',
        linksEtc: [],
        members: 4,
        isArchived: false,
        isForDiploma: true,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 9,
        name: 'Старый портал кафедры',
        description: '<p>Устаревший информационный портал, выведенный из эксплуатации.</p>',
        specsNeeded: ['PHP', 'MySQL'],
        activityMap: genActivityMap(28, 0, 0),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 3,
        isArchived: true,
        isForDiploma: false,
        isPendingReq: false,
        isMember: true,
    },
    {
        id: 10,
        name: 'Мобильное приложение кампуса',
        description: '<p>Карта корпусов, навигация и полезные сервисы для студентов.</p>',
        specsNeeded: ['Flutter', 'Dart'],
        activityMap: genActivityMap(28, 0.6, 0.9),
        linkGL: '',
        linkTG: 'https://t.me/campus_app',
        linksEtc: [],
        members: 13,
        requests: 5,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: true,
    },
    {
        id: 11,
        name: 'Сервис анализа посещаемости',
        description: '<p>Веб-сервис для сбора и анализа посещаемости занятий с визуализацией статистики.</p>',
        specsNeeded: ['TypeScript', 'React.js', 'Chart.js'],
        activityMap: genActivityMap(28, 1.0, 0.6),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 10,
        requests: 2,
        isArchived: false,
        isForDiploma: true,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 12,
        name: 'Рекомендательная система курсов',
        description: '<p>ML-модель для рекомендаций учебных курсов на основе интересов студентов.</p>',
        specsNeeded: ['Python', 'Pandas', 'Scikit-learn'],
        activityMap: genActivityMap(28, 0.8, 0.8),
        linkGL: 'https://gitlab.com/ml/course-recommender',
        linkTG: '',
        linksEtc: [],
        members: 7,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: true,
    },
    {
        id: 13,
        name: 'Веб-портфолио выпускника',
        description: '<p>Шаблон персонального портфолио для студентов и выпускников.</p>',
        specsNeeded: ['HTML', 'CSS', 'JavaScript'],
        activityMap: genActivityMap(28, 0.3, 1.3),
        linkGL: '',
        linkTG: '',
        linksEtc: ['https://portfolio.example.com'],
        members: 5,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: true,
        isMember: false,
    },
    {
        id: 14,
        name: 'Система бронирования аудиторий',
        description: '<p>Внутренний сервис для бронирования учебных аудиторий и переговорных.</p>',
        specsNeeded: ['Java', 'Spring', 'PostgreSQL'],
        activityMap: genActivityMap(28, 0.6, 1.8),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 14,
        requests: 3,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 15,
        name: 'Учебная CRM для кафедры',
        description: '<p>CRM-система для учёта студентов, тем дипломов и научных руководителей.</p>',
        specsNeeded: ['Laravel', 'MySQL', 'Docker'],
        activityMap: genActivityMap(28, 0.3, 1.3),
        linkGL: 'https://gitlab.com/internal/edu-crm',
        linkTG: '',
        linksEtc: [],
        members: 12,
        isArchived: false,
        isForDiploma: true,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 16,
        name: 'Игровой движок для курсовой',
        description: '<p>Простой 2D-движок для учебных игровых проектов.</p>',
        specsNeeded: ['C++', 'OpenGL'],
        activityMap: genActivityMap(28, 0.4, 0.6),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 6,
        isArchived: false,
        isForDiploma: true,
        isPendingReq: false,
        isMember: true,
    },
    {
        id: 17,
        name: 'API электронного журнала',
        description: '<p>REST API для электронного журнала оценок и посещаемости.</p>',
        specsNeeded: ['Node.js', 'NestJS', 'PostgreSQL'],
        activityMap: genActivityMap(28, 0.2, 0.9),
        linkGL: 'https://gitlab.com/edu/e-journal-api',
        linkTG: '',
        linksEtc: [],
        members: 9,
        requests: 1,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 18,
        name: 'Парсер учебных планов',
        description: '<p>Утилита для парсинга PDF-файлов учебных планов и преобразования в JSON.</p>',
        specsNeeded: ['Python'],
        activityMap: genActivityMap(28, 0.9, 1.6),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 3,
        isArchived: true,
        isForDiploma: false,
        isPendingReq: false,
        isMember: false,
    },
    {
        id: 19,
        name: 'Сайт студенческого клуба',
        description: '<p>Публичный сайт с новостями, мероприятиями и регистрацией участников.</p>',
        specsNeeded: ['Next.js', 'TypeScript'],
        activityMap: genActivityMap(28, 0.9, 0.9),
        linkGL: '',
        linkTG: 'https://t.me/student_club',
        linksEtc: ['https://club.example.com'],
        members: 16,
        isArchived: false,
        isForDiploma: false,
        isPendingReq: true,
        isMember: false,
    },
    {
        id: 20,
        name: 'Архив выпускных работ',
        description: '<p>Система хранения и поиска выпускных квалификационных работ.</p>',
        specsNeeded: ['Django', 'PostgreSQL'],
        activityMap: genActivityMap(28, 0.1, 0.1),
        linkGL: '',
        linkTG: '',
        linksEtc: [],
        members: 5,
        isArchived: true,
        isForDiploma: false,
        isPendingReq: false,
        isMember: true,
    },
]

export function getHomeProjects(): ProjectFull[] {
    return allTheProjects.filter(
        p => p.isMember,
    ).map(({ isMember, ...rest }) => rest)
}

export function getExploreProjects(): ProjectPublic[] {
    return allTheProjects.filter(
        p => (!p.isMember && !p.isArchived),
    ).map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        specsNeeded: p.specsNeeded,
        activity: p.activityMap.reduce((a, b) => a + b) / p.activityMap.length,
        isForDiploma: p.isForDiploma,
        isPendingReq: p.isPendingReq,
    }))
}

export function getProjectById(projectId: number): AnyProject | null {
    const projectInQuestion = allTheProjects.find(p => p.id === projectId)

    if (!projectInQuestion) {
        return null
    }

    if (projectInQuestion.isMember) {
        const { isMember, ...rest } = projectInQuestion
        return rest as AnyProject
    }
    else {
        return {
            id: projectInQuestion.id,
            name: projectInQuestion.name,
            description: projectInQuestion.description,
            specsNeeded: projectInQuestion.specsNeeded,
            activity: projectInQuestion.activityMap.reduce((a, b) => a + b) / projectInQuestion.activityMap.length,
            isForDiploma: projectInQuestion.isForDiploma,
            isPendingReq: projectInQuestion.isPendingReq,
        }
    }
}

export function getSpecOptions(): string[] {
    return [
        'JavaScript',
        'TypeScript',
        'Python',
        'C++',
        'C#',
        'C',
        'Node.js',
        'Vue.js',
        'Angular.js',
        'React.js',
        'Virtual Reality',
        'Machine Learning',
        'Linux',
        'PHP',
        'Rust',
        'Java',
        'Kotlin',
        'Flutter',
        'Swift',
    ]
}

export function getTinyMceKey(): string {
    return import.meta.env.VITE_TINYMCE_KEY ?? ''
}
