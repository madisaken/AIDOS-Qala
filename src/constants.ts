import { User, Plot, Project, Deal, Activity } from './types';

export const currentUser: User = {
  company: "BI Group",
  bin: "080940004455",
  role: "investor",
  industry: "Строительство и девелопмент",
  verified: true,
  avatar: "BG",
  projects: ["BI Alatau Business Centre", "BI Alatau Residences"],
  watchlist: ["GD-002", "GD-003", "GW-001"]
};

export const mockPlots: Plot[] = [
  {
    id: "GD-001", cadastral: "02:317:045:0218",
    name: "Участок у Main Avenue", district: "Golden",
    type: "Коммерческая застройка",
    zone: "К-1", zoneLabel: "Коммерческая",
    area: 12500, maxFloors: 12, density: "60%",
    status: "occupied",
    price: 45000, total: 562500000,
    srs: 78, srsDetail: { eng: 85, transport: 72, docs: 90, neighbors: 65 },
    allowed: ["Офис", "Mixed-use", "Гостиница"],
    infra: { roads: "на участке", electro: "на участке", water: "200м", gas: "500м", sewer: "300м" },
    owner: "BI Group", verified: true,
    views: 342, requests: 8,
    coordinates: [[43.85, 77.04], [43.855, 77.04], [43.855, 77.045], [43.85, 77.045]]
  },
  {
    id: "GD-002", cadastral: "02:317:045:0315",
    name: "Участок рядом с Academic Town", district: "Golden",
    type: "Жилая застройка",
    zone: "Ж-4", zoneLabel: "Жилая",
    area: 8200, maxFloors: 9, density: "45%",
    status: "considering",
    price: 38000, total: 311600000,
    srs: 62, srsDetail: { eng: 55, transport: 70, docs: 80, neighbors: 45 },
    allowed: ["ЖК", "Mixed-use"],
    infra: { roads: "на участке", electro: "100м", water: "на участке", gas: "1.2км", sewer: "800м" },
    owner: "ТОО «Алатау Инвест»", verified: true,
    views: 187, requests: 3,
    coordinates: [[43.845, 77.05], [43.85, 77.05], [43.85, 77.055], [43.845, 77.055]]
  },
  {
    id: "GD-003", cadastral: "02:317:046:0102",
    name: "Промышленная зона юг", district: "Golden",
    type: "Промышленная зона",
    zone: "П-2", zoneLabel: "Промышленная",
    area: 45000, maxFloors: 3, density: "40%",
    status: "available",
    price: 15000, total: 675000000,
    srs: 45, srsDetail: { eng: 30, transport: 50, docs: 70, neighbors: 30 },
    allowed: ["Производство", "Склад", "Логистика"],
    infra: { roads: "500м", electro: "на участке", water: "800м", gas: "2км", sewer: "нет" },
    owner: "Акимат Алатау", verified: true,
    views: 95, requests: 1,
    coordinates: [[43.84, 77.045], [43.845, 77.045], [43.845, 77.05], [43.84, 77.05]]
  },
  {
    id: "GD-004", cadastral: "02:317:047:0410",
    name: "Участок у Медицинского кластера", district: "Golden",
    type: "Медицинский центр",
    zone: "К-2", zoneLabel: "Коммерческая",
    area: 5600, maxFloors: 7, density: "55%",
    status: "occupied",
    price: 55000, total: 308000000,
    srs: 88, srsDetail: { eng: 92, transport: 85, docs: 95, neighbors: 80 },
    allowed: ["Клиника", "Офис", "Фарма"],
    infra: { roads: "на участке", electro: "на участке", water: "на участке", gas: "300м", sewer: "на участке" },
    owner: "BI Group", verified: true,
    views: 521, requests: 14,
    coordinates: [[43.855, 77.05], [43.86, 77.05], [43.86, 77.055], [43.855, 77.055]]
  },
  {
    id: "GW-001", cadastral: "02:318:012:0055",
    name: "Территория у озера", district: "Growing",
    type: "Рекреационная зона",
    zone: "Р-1", zoneLabel: "Рекреационная",
    area: 22000, maxFloors: 4, density: "25%",
    status: "available",
    price: 28000, total: 616000000,
    srs: 35, srsDetail: { eng: 20, transport: 40, docs: 50, neighbors: 30 },
    allowed: ["Санаторий", "Спорт-комплекс", "Парк"],
    infra: { roads: "1.5км", electro: "2км", water: "на участке", gas: "нет", sewer: "нет" },
    owner: "Акимат Алатау", verified: true,
    views: 64, requests: 0,
    coordinates: [[43.86, 77.06], [43.865, 77.06], [43.865, 77.065], [43.86, 77.065]]
  }
];

export const mockProjects: Project[] = [
  {
    id: "proj-001",
    name: "BI Alatau Business Centre",
    plotId: "GD-001",
    type: "Бизнес-центр класса A",
    stage: "Монтаж каркаса",
    progress: 62,
    plannedEnd: "2027-09-01",
    image: "https://picsum.photos/seed/build1/800/600",
    status: "active",
    monitoring: {
      stages: [
        { name: "Фундамент", status: "completed", progress: 100 },
        { name: "Каркас", status: "current", progress: 45 },
        { name: "Фасад", status: "pending", progress: 0 },
        { name: "Отделка", status: "pending", progress: 0 },
        { name: "Сдача", status: "pending", progress: 0 },
      ],
      timeline: {
        planned: { start: "2025-01-01", end: "2027-09-01" },
        actual: { start: "2025-01-15", end: "2027-10-15" },
      },
      images: [
        { url: "https://picsum.photos/seed/build1/800/600", label: "Спутниковый снимок (Март 2026)" },
        { url: "https://picsum.photos/seed/build2/800/600", label: "Вид с дрона (Февраль 2026)" },
      ],
    },
    permits: {
      steps: [
        {
          id: "p1", name: "Получение ТУ на подключение к сетям", duration: "15 дней", status: "completed", date: "01.02.2026",
          details: { docs: ["Заявление", "План участка"], authority: "Алатау Энерго", contact: "+7 (727) 333-22-11" }
        },
        {
          id: "p2", name: "Архитектурно-планировочное задание", duration: "20 дней", status: "completed", date: "25.02.2026",
          details: { docs: ["Эскизный проект", "ТУ"], authority: "Управление архитектуры", contact: "+7 (727) 444-55-66" }
        },
        {
          id: "p3", name: "Экспертиза проекта", duration: "30 дней", status: "current", date: "В процессе (день 12/30)",
          details: { docs: ["Рабочий проект", "Расчеты"], authority: "Госэкспертиза", contact: "+7 (727) 555-66-77" }
        },
        {
          id: "p4", name: "Разрешение на строительство", duration: "10 дней", status: "pending",
          details: { docs: ["Заключение экспертизы"], authority: "ГАСК", contact: "+7 (727) 666-77-88" }
        },
        {
          id: "p5", name: "Ввод в эксплуатацию", duration: "15 дней", status: "pending",
          details: { docs: ["Акт приемки"], authority: "Комиссия акимата", contact: "+7 (727) 777-88-99" }
        },
      ]
    },
    risks: [
      { level: "warning", text: "Задержка поставки металлоконструкций — 5 дней" }
    ],
    budget: { plan: 1912000000, fact: 1187000000, percent: 62 }
  },
  {
    id: "proj-002",
    name: "BI Alatau Residences",
    plotId: "GD-004",
    type: "ЖК, средняя этажность",
    stage: "Фундамент",
    progress: 28,
    plannedEnd: "2028-03-01",
    image: "https://picsum.photos/seed/res1/800/600",
    status: "active",
    monitoring: {
      stages: [
        { name: "Фундамент", status: "current", progress: 28 },
        { name: "Каркас", status: "pending", progress: 0 },
        { name: "Фасад", status: "pending", progress: 0 },
        { name: "Отделка", status: "pending", progress: 0 },
        { name: "Сдача", status: "pending", progress: 0 },
      ],
      timeline: {
        planned: { start: "2026-01-01", end: "2028-03-01" },
        actual: { start: "2026-01-01", end: "2028-03-01" },
      },
      images: [
        { url: "https://picsum.photos/seed/res1/800/600", label: "Котлован (Март 2026)" },
      ],
    },
    permits: {
      steps: [
        {
          id: "p1", name: "Получение ТУ на подключение к сетям", duration: "15 дней", status: "completed", date: "15.01.2026",
          details: { docs: ["Заявление"], authority: "Алатау Энерго", contact: "+7 (727) 333-22-11" }
        },
        {
          id: "p2", name: "Архитектурно-планировочное задание", duration: "20 дней", status: "completed", date: "10.02.2026",
          details: { docs: ["Эскизный проект"], authority: "Управление архитектуры", contact: "+7 (727) 444-55-66" }
        },
        {
          id: "p3", name: "Экспертиза проекта", duration: "30 дней", status: "pending",
          details: { docs: ["Рабочий проект"], authority: "Госэкспертиза", contact: "+7 (727) 555-66-77" }
        },
      ]
    },
    risks: [],
    budget: { plan: 980000000, fact: 274000000, percent: 28 }
  }
];

export const mockDeals: Deal[] = [
  { id: "D-001", plotId: "GD-002", status: "request_sent", date: "2026-03-12", owner: "ТОО «Алатау Инвест»", price: 311600000, response: "Ответ получен — предлагают встречу" },
  { id: "D-002", plotId: "GD-003", status: "request_sent", date: "2026-03-10", owner: "Акимат Алатау", price: 675000000, response: null },
  { id: "D-003", plotId: "GW-001", status: "request_sent", date: "2026-03-15", owner: "Акимат Алатау", price: 616000000, response: null },
  { id: "D-004", plotId: "GD-007", status: "negotiation", date: "2026-02-20", owner: "ИП Касымов", price: 450000000, response: "В процессе согласования цены" },
  { id: "D-005", plotId: "GD-005", status: "escrow", date: "2026-01-15", owner: "ТОО «Capital Realty»", price: 890000000, response: "Ожидание подтверждения банка" },
  { id: "D-006", plotId: "GD-006", status: "closed", date: "2025-12-01", owner: "Акимат Алатау", price: 1200000000, response: "Сделка завершена" }
];

export const mockActivity: Activity[] = [
  { text: "Владелец ТОО «Алатау Инвест» ответил на ваш запрос по GD-002", time: "2 часа назад", icon: "💬" },
  { text: "Получено разрешение: АПЗ по проекту BI Alatau Residences", time: "Вчера", icon: "✅" },
  { text: "Новый участок GW-001 соответствует вашему профилю", time: "Вчера", icon: "📍" },
  { text: "Обновлён прогресс стройки: BI Alatau Business Centre → 62%", time: "2 дня назад", icon: "🏗️" },
  { text: "Отчёт Best Use по GD-002 готов к просмотру", time: "3 дня назад", icon: "📊" }
];
