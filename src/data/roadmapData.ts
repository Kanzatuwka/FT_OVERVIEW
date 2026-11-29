export type Language = 'ru' | 'de';

export interface RoleItem {
  id: string;
  title: string;
  infographicSummary: string;
  taskFocusLabel: string;
  taskFocus: string;
  fitLabel: string;
  fitReason: string;
}

export interface WebQaPillar {
  id: string;
  title: string;
  details: {
    label?: string;
    text: string;
  }[];
}

export interface PromotionItem {
  id: string;
  title: string;
  infographicHint: string;
  description: string;
}

export interface UpdateItem {
  id: string;
  index: string;
  title: string;
  infographicHint: string;
  description: string;
}

export interface RoadmapContent {
  lang: Language;
  langLabel: string;
  brandTitle: string;
  nav: {
    infographic: string;
    section1: string;
    section2: string;
    section3: string;
    section4: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    jumpToDetails: string;
    openInfographic: string;
  };
  infographic: {
    imagePath: string;
    imageAlt: string;
    figureLabel: string;
    caption: string;
    zoomButton: string;
    closeModal: string;
    toggleZoomIn: string;
    toggleZoomOut: string;
    downloadLabel: string;
    fallbackTitle: string;
    fallbackNote: string;
  };
  sections: {
    s1: {
      number: string;
      title: string;
      roles: RoleItem[];
    };
    s2: {
      number: string;
      title: string;
      pillars: WebQaPillar[];
    };
    s3: {
      number: string;
      title: string;
      fromLabel: string;
      items: PromotionItem[];
    };
    s4: {
      number: string;
      title: string;
      items: UpdateItem[];
    };
  };
  footer: {
    note: string;
    backToTop: string;
  };
}

const BASE = import.meta.env.BASE_URL;

export const ROADMAP_CONTENT: Record<Language, RoadmapContent> = {
  ru: {
    lang: 'ru',
    langLabel: 'Русский',
    brandTitle: 'Field Testing & QA',
    nav: {
      infographic: 'Инфографика',
      section1: '01. Позиции',
      section2: '02. Web QA',
      section3: '03. Промоушн',
      section4: '04. Обновить',
    },
    hero: {
      kicker: 'Карьерная дорожная карта · Русская версия',
      title: 'Карьерная дорожная карта: Field Testing & QA',
      subtitle: 'Визуальная схема и подробное руководство по позициям, переходу в Web QA и карьерному росту',
      lead: 'Несмотря на перерыв после января 2023 года и обучение в сфере разработки (Flutter/Dart), практический опыт в 3G/4G/5G-тестировании, работе с прототипами, лог-анализе, руководстве командой и полевой валидации в automotive-секторе остаётся востребованным.',
      jumpToDetails: 'Перейти к подробному разбору',
      openInfographic: 'Открыть инфографику',
    },
    infographic: {
      imagePath: `${BASE}assets/aistudio/Gemini_Generated_Image_rq30jxrq30jxrq30_8f5b8ce3.jpg`,
      imageAlt: 'Инфографика: Карьерная дорожная карта Field Testing & QA на русском языке',
      figureLabel: 'Илл. 01 · Инфографика (RU)',
      caption: 'Обзорная схема из 4 разделов: доступные позиции, вход в Web QA, следующий промоушн и актуальные навыки.',
      zoomButton: 'Увеличить схему',
      closeModal: 'Закрыть',
      toggleZoomIn: 'Крупнее (100%)',
      toggleZoomOut: 'По размеру экрана',
      downloadLabel: 'Открыть оригинал',
      fallbackTitle: 'Карьерная дорожная карта: Field Testing & QA',
      fallbackNote: 'Визуальная инфографика (RU)',
    },
    sections: {
      s1: {
        number: '01',
        title: 'Доступные позиции в Field Testing (с учётом текущего опыта и паузы)',
        roles: [
          {
            id: 'adas',
            title: 'Automotive / ADAS Test Engineer (Validation Engineer / Testfahrer)',
            infographicSummary: 'валидация автопилота, сенсоры, V2X',
            taskFocusLabel: 'Суть задач',
            taskFocus:
              'Полевая валидация систем автопилота, ассистентов водителя (ADAS), сенсоров, камер, радаров, навигации и V2X в реальных дорожных условиях.',
            fitLabel: 'Почему подходит',
            fitReason:
              'Есть прямой опыт валидации сложных систем автопилота в Германии (Momenta).',
          },
          {
            id: '5g-drive',
            title: '5G / Network / Drive Test Engineer (Telecom & Operator Testing)',
            infographicSummary: 'телеком-сети, 4G/5G, carrier validation',
            taskFocusLabel: 'Суть задач',
            taskFocus:
              'Маршрутное и полевое тестирование мобильных сетей (4G/5G), проверка покрытия, пропускной способности, хендоверов и соответствия требованиям операторов связи (carrier validation).',
            fitLabel: 'Почему подходит',
            fitReason:
              'Более 500 проведённых сетевых и функциональных тестов на прототипах в Thundersoft, работа с операторами и вендорами.',
          },
          {
            id: 'connected-vehicle',
            title: 'Connected Vehicle / Smart Mobility Field Tester',
            infographicSummary: 'телематика, связь в движении',
            taskFocusLabel: 'Суть задач',
            taskFocus:
              'Проверка стабильности мобильной связи (LTE/5G/C-V2X), телематики и мультимедийных систем автомобиля в движении.',
            fitLabel: 'Почему подходит',
            fitReason:
              'Опыт работы со smartphone- и smart-vehicle-проектами в 4G/5G-средах.',
          },
          {
            id: 'iot-hardware',
            title: 'IoT / Hardware & Lab-to-Field QA Engineer',
            infographicSummary: 'Android OS, ADB, Qualcomm/MTK, Linux',
            taskFocusLabel: 'Суть задач',
            taskFocus:
              'Тестирование «умных» устройств, терминалов, модулей связи и встроенных систем как в лаборатории, так и на реальных объектах.',
            fitLabel: 'Почему подходит',
            fitReason:
              'Знание Android OS, ADB, Qualcomm/MTK Tools, Linux и работы с инженерными прототипами.',
          },
          {
            id: 'mobile-beta',
            title: 'Mobile / Beta & Pre-Release Device QA Specialist',
            infographicSummary: 'релизные тесты на реальных устройствах',
            taskFocusLabel: 'Суть задач',
            taskFocus:
              'Предрелизная проверка мобильных приложений и устройств в реальных сценариях использования (слабый сигнал, перегрев, переключение сетей, фоновые ограничения).',
            fitLabel: 'Почему подходит',
            fitReason:
              'Сочетание коммерческого mobile QA и актуальных навыков разработки на Flutter/Dart.',
          },
        ],
      },
      s2: {
        number: '02',
        title: 'Вход в Web QA (сертификация и практический минимум)',
        pillars: [
          {
            id: 'istqb',
            title: 'Сертификация ISTQB Certified Tester Foundation Level (CTFL v4.0)',
            details: [
              {
                label: 'Сроки',
                text: '3–6 недель при самостоятельной подготовке (1–2 часа в день), так как база тест-дизайна и баг-репортинга уже знакома.',
              },
              {
                label: 'Стоимость в Германии',
                text: 'Около 225 € нетто (примерно 267,75 € брутто с учётом НДС) за экзамен без обязательной покупки курсов.',
              },
            ],
          },
          {
            id: 'stack',
            title: 'Технический стек для старта в Web QA',
            details: [
              {
                label: 'DevTools',
                text: 'Уверенная работа с Chrome / Firefox DevTools (Elements, Console, Network, Application/Storage).',
              },
              {
                label: 'API и протоколы',
                text: 'Проверка REST API и HTTP-запросов (Postman, анализ статусов, заголовков, токенов авторизации).',
              },
              {
                label: 'БД и вёрстка',
                text: 'Базовые SQL-запросы для проверки данных в БД, понимание кроссбраузерности и адаптивной вёрстки (HTML/CSS/JS).',
              },
            ],
          },
          {
            id: 'portfolio',
            title: 'Портфолио (чтобы закрыть отсутствие коммерческого Web QA)',
            details: [
              {
                text: 'Подготовить 1–2 показательных кейса по реальному веб-приложению: тест-план, чек-лист, структурированные баг-репорты (со скриншотами и логами Network/Console) и базовый UI-автотест (например, на Playwright или Cypress).',
              },
            ],
          },
        ],
      },
      s3: {
        number: '03',
        title: 'Следующий промоушн с позиции Mobile Field Test Engineer',
        fromLabel: 'Вектор развития',
        items: [
          {
            id: 'senior-lead',
            title: 'Senior / Lead Field Test Engineer (или Team Lead)',
            infographicHint: 'координация, менторство',
            description:
              'Координация многорегиональных проектов, менторство и онбординг новых инженеров, контроль качества отчётности и коммуникация с клиентами, операторами и вендорами.',
          },
          {
            id: 'automation-tooling',
            title: 'Test Automation / Tooling Engineer',
            infographicHint: 'Python-скрипты, парсинг логов',
            description:
              'Разработка утилит и Python-скриптов для автоматического парсинга логов, сбора сетевых метрик, фильтрации аномалий и подготовки отчётов. Естественный мостик между field testing и разработкой.',
          },
          {
            id: 'rf-modem',
            title: 'RF / Network / Modem / Protocol Validation Engineer',
            infographicHint: '5G SA/NSA, радиоанализ',
            description:
              'Углубление в радиопараметры, 5G SA/NSA, хендоверы, пропускную способность и совместимость модемов/чипсетов с требованиями мобильных операторов.',
          },
          {
            id: 'coordinator-qa-lead',
            title: 'Test Project Coordinator / QA Lead',
            infographicHint: 'планирование циклов, релизы',
            description:
              'Планирование циклов тестирования, управление приоритетами совместно с R&D, контроль эскалаций и релизных критериев качества.',
          },
        ],
      },
      s4: {
        number: '04',
        title: 'Что обновить и подтянуть уже сейчас',
        items: [
          {
            id: '5g-scenarios',
            index: '01',
            title: 'Актуальные сценарии 5G',
            infographicHint: '5G SA, VoNR и сложные handover-кейсы',
            description:
              '5G Standalone (SA), VoNR (Voice over New Radio), межтехнологические хендоверы (5G SA ↔ LTE ↔ fallback) и энергопотребление модемов.',
          },
          {
            id: 'log-automation',
            index: '02',
            title: 'Автоматизация разбора логов',
            infographicHint: 'Автоматизация анализа логов (Python + AI)',
            description:
              'Связка классического анализа модемных/ADB-логов с Python и современными ИИ-инструментами для быстрого поиска корневых причин и сокращения времени на воспроизведение багов.',
          },
          {
            id: 'modern-android',
            index: '03',
            title: 'Особенности современного Android',
            infographicHint: 'Современный Android (фоновые ограничения, энергосбережения)',
            description:
              'Жёсткие фоновые ограничения (Doze, App Standby, фоновая геолокация и сетевые лимиты) и их влияние на стабильность связи.',
          },
          {
            id: 'gap-mobility',
            index: '04',
            title: 'Подача паузы и готовность к мобильности',
            infographicHint: 'Подготовка кейсов о паузе и релокации в Германии',
            description:
              'Чёткая аргументация для интервью (перерыв был использован для целенаправленного изучения разработки приложений на Flutter/Dart, что усилило понимание архитектуры ПО «изнутри»), а также готовность к командировкам, водительским тестам и релокации по Германии.',
          },
        ],
      },
    },
    footer: {
      note: 'Карьерная дорожная карта · Field Testing & QA · Двуязычный обзор (RU / DE)',
      backToTop: 'Наверх',
    },
  },
  de: {
    lang: 'de',
    langLabel: 'Deutsch',
    brandTitle: 'Field Testing & QA',
    nav: {
      infographic: 'Infografik',
      section1: '01. Positionen',
      section2: '02. Web QA',
      section3: '03. Aufstieg',
      section4: '04. Aktualisieren',
    },
    hero: {
      kicker: 'Karriere-Roadmap · Deutsche Version',
      title: 'Karriere-Roadmap: Field Testing & QA',
      subtitle: 'Visuelle Übersicht und detaillierter Leitfaden zu Positionen, Web-QA-Einstieg und nächstem Karriereschritt',
      lead: 'Trotz der beruflichen Pause seit Januar 2023 und der Weiterbildung im Bereich App-Entwicklung (Flutter/Dart) bleibt die fundierte Praxiserfahrung in 3G/4G/5G-Tests, Prototypen-Validierung, Log-Analyse, Teamführung sowie Automotive-Feldtests auf dem deutschen Markt hochrelevant.',
      jumpToDetails: 'Zur detaillierten Übersicht',
      openInfographic: 'Infografik öffnen',
    },
    infographic: {
      imagePath: `${BASE}assets/aistudio/Gemini_Generated_Image_rq30jxrq30jxrq30__1__b8e96cb8.jpg`,
      imageAlt: 'Infografik: Karriere-Roadmap Field Testing & QA auf Deutsch',
      figureLabel: 'Abb. 01 · Infografik (DE)',
      caption: 'Kompakte Übersicht der 4 Bereiche: verfügbare Positionen, Einstieg in Web QA, nächster Karriereschritt und aktuelle Schwerpunkte.',
      zoomButton: 'Grafik vergrößern',
      closeModal: 'Schließen',
      toggleZoomIn: 'Originalgröße (100%)',
      toggleZoomOut: 'An Bildschirm anpassen',
      downloadLabel: 'Original öffnen',
      fallbackTitle: 'Karriere-Roadmap: Field Testing & QA',
      fallbackNote: 'Visuelle Infografik (DE)',
    },
    sections: {
      s1: {
        number: '01',
        title: 'Verfügbare Positionen im Field Testing (unter Berücksichtigung von Erfahrung & Lernpause)',
        roles: [
          {
            id: 'adas',
            title: 'Automotive / ADAS Test Engineer (Validation Engineer / Testfahrer)',
            infographicSummary: 'Autopilot-Validierung, Sensorik, V2X',
            taskFocusLabel: 'Aufgabenfokus',
            taskFocus:
              'Feldvalidierung von Autopilot-Systemen, Fahrerassistenzsystemen (ADAS), Sensorik (Kamera, Radar, LiDAR), Navigation und V2X unter realen Fahrbedingungen.',
            fitLabel: 'Passung',
            fitReason:
              'Direkte Vorerfahrung in der Validierung komplexer Autopilot-Systeme in Deutschland (Momenta).',
          },
          {
            id: '5g-drive',
            title: '5G / Network / Drive Test Engineer (Telecom & Operator Testing)',
            infographicSummary: 'Mobilfunknetze, 4G/5G, Carrier Validation',
            taskFocusLabel: 'Aufgabenfokus',
            taskFocus:
              'Durchführen von Drive- und Walk-Tests in 4G/5G-Netzen, Prüfung von Netzabdeckung, Datendurchsatz, Handover-Stabilität und Carrier Validation.',
            fitLabel: 'Passung',
            fitReason:
              'Über 500 durchgeführte Netzwerk- und Funktionstests auf Prototypgeräten bei Thundersoft in Zusammenarbeit mit internationalen Netzbetreibern.',
          },
          {
            id: 'connected-vehicle',
            title: 'Connected Vehicle / Smart Mobility Field Tester',
            infographicSummary: 'Telematik, Konnektivität in Bewegung',
            taskFocusLabel: 'Aufgabenfokus',
            taskFocus:
              'Absicherung der mobilen Konnektivität (LTE/5G/C-V2X), Telematik und Infotainment-Systeme im Fahrbetrieb.',
            fitLabel: 'Passung',
            fitReason:
              'Erfahrung mit Smartphone- und Smart-Vehicle-Projekten in 4G/5G-Testumgebungen.',
          },
          {
            id: 'iot-hardware',
            title: 'IoT / Hardware & Lab-to-Field QA Engineer',
            infographicSummary: 'Android OS, ADB, Qualcomm/MTK, Linux',
            taskFocusLabel: 'Aufgabenfokus',
            taskFocus:
              'System- und Feldtests für vernetzte Endgeräte, Terminals, Kommunikationsmodule und Embedded-Systeme im Labor und im Außeneinsatz.',
            fitLabel: 'Passung',
            fitReason:
              'Sicherer Umgang mit Android OS, ADB Tools, Qualcomm & MTK Tools, Linux sowie Prototyp-Hardware.',
          },
          {
            id: 'mobile-beta',
            title: 'Mobile / Beta & Pre-Release Device QA Specialist',
            infographicSummary: 'Release-Tests auf realen Endgeräten',
            taskFocusLabel: 'Aufgabenfokus',
            taskFocus:
              'Vorab-Validierung mobiler Apps und Endgeräte unter realen Nutzungsbedingungen (schwache Netzabdeckung, Wärmeentwicklung, Netzwechsel, Hintergrundbeschränkungen).',
            fitLabel: 'Passung',
            fitReason:
              'Kombination aus mehrjähriger Mobile-QA-Praxis und aktuellem Know-how in der Flutter/Dart-Entwicklung.',
          },
        ],
      },
      s2: {
        number: '02',
        title: 'Einstieg in Web QA (Zertifizierung & Praxisnachweise)',
        pillars: [
          {
            id: 'istqb',
            title: 'Zertifizierung ISTQB Certified Tester Foundation Level (CTFL v4.0)',
            details: [
              {
                label: 'Zeitaufwand',
                text: 'Ca. 3–6 Wochen im Selbststudium (1–2 Stunden täglich), da Grundlagen wie Testdesign, Teststufen und Bug-Reporting bereits aus der Praxis bekannt sind.',
              },
              {
                label: 'Prüfungskosten in Deutschland',
                text: 'Ca. 225 € zzgl. MwSt. (rund 267,75 € brutto) für die reine Prüfung ohne verpflichtenden Vorbereitungskurs.',
              },
            ],
          },
          {
            id: 'stack',
            title: 'Technischer Fokus für den Start im Web QA',
            details: [
              {
                label: 'DevTools',
                text: 'Sicherer Umgang mit Chrome / Firefox DevTools (Elements, Console, Network, Application/Storage).',
              },
              {
                label: 'API & Requests',
                text: 'Prüfen von REST-APIs und HTTP-Requests (Postman, Statuscodes, Header, Authentifizierungs-Tokens).',
              },
              {
                label: 'Datenbank & Web-Basics',
                text: 'Grundlegende SQL-Abfragen zur Datenvalidierung sowie Verständnis von Cross-Browser-Kompatibilität und responsivem Webdesign (HTML/CSS/JS).',
              },
            ],
          },
          {
            id: 'portfolio',
            title: 'Portfolio (um fehlende kommerzielle Web-QA-Praxis auszugleichen)',
            details: [
              {
                text: '1–2 aussagekräftige Fallstudien zu einer realen Webanwendung vorbereiten: Testplan, Checkliste, strukturierte Bug-Reports (inkl. Screenshots sowie Network-/Console-Logs) und ein erster UI-Autotest (z. B. mit Playwright oder Cypress).',
              },
            ],
          },
        ],
      },
      s3: {
        number: '03',
        title: 'Nächster Karriereschritt aus der Position Mobile Field Test Engineer',
        fromLabel: 'Entwicklungspfad',
        items: [
          {
            id: 'senior-lead',
            title: 'Senior / Lead Field Test Engineer (oder Team Lead)',
            infographicHint: 'Koordination, Mentoring',
            description:
              'Steuerung länderübergreifender Testprojekte, Einarbeitung und Mentoring neuer Teammitglieder, Qualitätssicherung des Reportings sowie direkte Kommunikation mit Kunden, Netzbetreibern und Herstellern.',
          },
          {
            id: 'automation-tooling',
            title: 'Test Automation / Tooling Engineer',
            infographicHint: 'Python-Skripte, Log-Analyse',
            description:
              'Entwicklung von Python-Skripten und internen Tools zur automatisierten Log-Analyse, Erfassung von Netzmetriken und Fehlerfilterung – eine ideale Brücke zwischen Field Testing und Softwareentwicklung.',
          },
          {
            id: 'rf-modem',
            title: 'RF / Network / Modem / Protocol Validation Engineer',
            infographicHint: '5G SA/NSA, Funkanalyse',
            description:
              'Tiefere Spezialisierung auf Funkparameter, 5G SA/NSA, Handover-Szenarien, Durchsatzmessungen und die Kompatibilität von Modems/Chipsätzen mit Operator-Spezifikationen.',
          },
          {
            id: 'coordinator-qa-lead',
            title: 'Test Project Coordinator / QA Lead',
            infographicHint: 'Testzyklen, Release-Steuerung',
            description:
              'Planung von Testzyklen, Abstimmung von Fehlerprioritäten mit R&D-Teams, Eskalationsmanagement und Verantwortung für Release-Freigabekriterien.',
          },
        ],
      },
      s4: {
        number: '04',
        title: 'Was jetzt konkret aktualisiert werden sollte',
        items: [
          {
            id: '5g-scenarios',
            index: '01',
            title: 'Aktuelle 5G-Szenarien',
            infographicHint: '5G SA, VoNR und komplexe Handover-Szenarien',
            description:
              '5G Standalone (SA), VoNR (Voice over New Radio), Inter-RAT-Handover (5G SA ↔ LTE ↔ Fallback) sowie Energieeffizienz moderner Modems.',
          },
          {
            id: 'log-automation',
            index: '02',
            title: 'Automatisierte Log-Analyse',
            infographicHint: 'Automatisierte Log-Analyse (Python + KI)',
            description:
              'Kombination aus klassischer Modem-/ADB-Log-Auswertung, Python und modernen KI-Werkzeugen, um Ursachenanalysen (Root Cause Analysis) deutlich zu beschleunigen.',
          },
          {
            id: 'modern-android',
            index: '03',
            title: 'Aktuelles Android-Verhalten',
            infographicHint: 'Aktuelles Android (Hintergrundlimits, Energieverwaltung)',
            description:
              'Strenge Hintergrund- und Energiesparmechanismen (Doze, App Standby, Hintergrund-Standort- und Netzbeschränkungen) und deren Auswirkungen auf mobile Dienste.',
          },
          {
            id: 'gap-mobility',
            index: '04',
            title: 'Klare Argumentation zu Lernpause & Mobilität',
            infographicHint: 'Argumentation zur Lernpause & Umzugsbereitschaft in DE',
            description:
              'Die berufliche Pause im Interview als gezielte Weiterbildung in der App-Entwicklung (Flutter/Dart) positionieren, durch die das Verständnis für Softwarearchitektur vertieft wurde – ergänzt durch klare Bereitschaft zu Dienstreisen, Testfahrten und einem Umzug innerhalb Deutschlands.',
          },
        ],
      },
    },
    footer: {
      note: 'Karriere-Roadmap · Field Testing & QA · Zweisprachige Übersicht (RU / DE)',
      backToTop: 'Nach oben',
    },
  },
};
