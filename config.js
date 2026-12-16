// config.js
const portfolioData = {
    // Any text can be a plain string (same in every language) or { en: "...", az: "..." }.
    // Names listed here keep English capitals in Azerbaijani ("LinkedIn", not "LİNKEDİN").
    englishNames: ["API-Engine", "LinkedIn", "GitHub", "Unity", "Pipeline"],

    // Interface text that isn't part of a project or skill
    ui: {
        pageTitle: { en: "Portfolio | Software Developer", az: "Portfolio | Proqram Təminatçısı" },
        screenshot: { en: "screenshot", az: "ekran görüntüsü" },
        theme: { en: "Toggle color theme", az: "Rəng mövzusunu dəyiş" },
        language: { en: "Azərbaycan dilinə keç", az: "Switch to English" },
        top: { en: "Back to top", az: "Yuxarı qayıt" },
        close: { en: "Close", az: "Bağla" }
    },

    // Page sections, in display order. "id" is the data key below, "type" is how it renders
    // ("skills" or "cards"), "icon" is any Lucide icon name (https://lucide.dev/icons).
    sections: [
        { id: "skills", type: "skills", icon: "wrench", navLabel: { en: "Skills", az: "Bacarıqlar" }, title: { en: "Technical Arsenal", az: "Texniki Arsenal" } },
        { id: "projects", type: "cards", icon: "rocket", navLabel: { en: "Projects", az: "Layihələr" }, title: { en: "Featured Projects", az: "Seçilmiş Layihələr" } },
        { id: "lab", type: "cards", icon: "flask-conical", navLabel: "Lab", title: { en: "The Lab (Experiments & Arch Tests)", az: "Laboratoriya (Eksperimentlər və Arxitektura Testləri)" } }
    ],

    profile: {
        name: "Hüseyn Məmmədzadə",
        title: { en: "Data Analyst & Systems Developer", az: "Data Analitiki və Sistem Tərtibatçısı" },
        avatar: "assets/avatar.jpeg", // Replace with your image name, e.g., "profile.jpg"
        about: { en: "I am a developer who focuses on building fast, durable, and zero-cost architectures. I don't just write code; I design pipelines. Whether it's setting up automated data scrapers, building client-side apps, or optimizing memory in game engines, I believe in the philosophy of keeping systems simple, robust, and maintenance-free. If there isn't a good tool for a problem, I build it myself.", az: "Mən sürətli, dayanıqlı və sıfır xərcli arxitekturalar qurmağa fokuslanan proqramçıyam. Sadəcə kod yazmıram, data pipeline-ları dizayn edirəm. İstər avtomatlaşdırılmış data scraper-ləri qurmaq, istər client-side tətbiqlər hazırlamaq, istərsə də oyun mühərriklərində yaddaşı optimallaşdırmaq olsun, sistemləri sadə, möhkəm və texniki qulluq tələb etməyən saxlamaq fəlsəfəsinə inanıram. Bir problem üçün yaxşı alət yoxdursa, onu özüm yaradıram." },
        links: [
            { label: "GitHub", icon: "github", url: "https://github.com/" },
            { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/huseyn-mammadzada-806046394/" },
            { label: { en: "Email", az: "E-poçt" }, icon: "mail", url: "mailto:huseynmemmedzade416@gmail.com" }
        ]
    },
skills: [
        { 
            category: { en: "Languages", az: "Dillər" },
            icon: "code-xml",
            items: "Python, JavaScript, C#, SQL, HTML/CSS",
            icons: [
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
            ]
        },
        { 
            category: { en: "Backend & APIs", az: "Backend və API-lər" },
            icon: "server",
            items: "FastAPI, Flask, Node.js, HTTPX, Fetch API",
            icons: [
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
            ]
        },
        { 
            category: { en: "Data & Analytics", az: "Data və Analitika" },
            icon: "chart-column",
            items: "PowerBI, Pandas, MySQL, Excel",
            icons: [
                "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
                "https://upload.wikimedia.org/wikipedia/commons/7/73/Microsoft_Excel_2013-2019_logo.svg"
            ]
        },
        { 
            category: { en: "Tools & Architecture", az: "Alətlər və Arxitektura" },
            icon: "blocks",
            items: "GitHub Actions, Playwright, Object Pooling, REST APIs",
            icons: [
                "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg"
            ]
        }
    ],

    projects: [
        {
            title: { en: "1. API-Engine: Zero-Cost Automated API Directory", az: "1. API-Engine: Sıfır Xərcli Avtomatlaşdırılmış API Kataloqu" },
            subtitle: { en: "A fully automated, self-updating API directory built to solve the problem of outdated, deprecated open-source API lists.", az: "Köhnəlmiş açıq mənbəli API siyahıları problemini həll etmək üçün qurulmuş, tam avtomatlaşdırılmış və özünü yeniləyən API kataloqu." },
            links: [
                { label: { en: "Live Demo", az: "Canlı Demo" }, icon: "external-link", url: "https://api-engine.vercel.app" },
                { label: "GitHub Repo", url: "https://github.com/germanter/apiEngine" }
            ],
            paragraphs: [],
            bullets: {
                en: [
                "**The Architecture:** Split into three decoupled repositories to ensure zero downtime and zero hosting costs.",
                "**The Pipeline (Backend):** Built a custom ETL (Extract, Transform, Load) pipeline using **Python, HTTPX, and Playwright**. It scrapes 150+ modern AI and development APIs, tests their endpoints asynchronously for live/dead status, and cleans the data.",
                "**Automation:** Wrapped the entire Python scraping and validation script into a `runner.py` executed via **GitHub Actions** cron jobs, ensuring the data is always fresh.",
                "**Data Optimization:** Wrote a compression script to reduce the raw JSON payload size from 60kb to 20kb (`apiCmp.json`) for lightning-fast client requests.",
                "**The Frontend:** Built a purely client-side, highly responsive UI using Vanilla JS, HTML, and CSS. Implemented a custom fuzzy-logic search engine to make filtering instant."
                ],
                az: [
                    "**Arxitektura:** Fasiləsiz işləmə və sıfır hostinq xərci üçün üç müstəqil repozitoriyaya bölünüb.",
                    "**Pipeline (Backend):** **Python, HTTPX və Playwright** ilə xüsusi ETL (Extract, Transform, Load) pipeline-ı qurulub. 150-dən çox müasir AI və developer API-sini toplayır, endpoint-lərin işlək olub-olmadığını asinxron yoxlayır və datanı təmizləyir.",
                    "**Avtomatlaşdırma:** Python-da yazılmış toplama və yoxlama skripti `runner.py` faylında birləşdirilib və **GitHub Actions** cron tapşırıqları ilə işə salınır, beləcə data həmişə təzə qalır.",
                    "**Data optimallaşdırması:** Sorğuların ildırım sürətilə işləməsi üçün JSON həcmini 60kb-dan 20kb-a (`apiCmp.json`) endirən sıxma skripti yazılıb.",
                    "**Frontend:** Vanilla JS, HTML və CSS ilə tam client-side, yüksək responsiv interfeys qurulub. Filtrləmənin ani olması üçün xüsusi fuzzy-logic axtarış mühərriki tətbiq edilib."
                ]
            },
            images: [
                "assets/apiEngine.png",
            ]
        },
        {
            title: { en: "2. API-Engine Data Dashboard (PowerBI)", az: "2. API-Engine Data Paneli (PowerBI)" },
            subtitle: "",
            links: [
                { label: "GitHub Repo", url: "https://github.com/germanter/dataAnalaystProjects/blob/main/README(apiEngineDashboard).md" }
            ],
            paragraphs: [],
            bullets: {
                en: [
                "**The Goal:** Visualize the real-time health of the API-Engine database.",
                "**The Execution:** Connected **PowerBI** directly to the live, raw `api.json` web endpoint. Built a clean, automated dashboard that dynamically visualizes data status, alive/dead ratios, and categorizations without manual data entry."
                ],
                az: [
                    "**Məqsəd:** API-Engine bazasının vəziyyətini real vaxtda vizuallaşdırmaq.",
                    "**İcra:** **PowerBI** birbaşa canlı `api.json` veb endpoint-inə qoşulub. Data statusunu, işlək/işləməyən nisbətini və kateqoriyaları əl ilə data daxil etmədən dinamik göstərən səliqəli, avtomatik panel qurulub."
                ]
            },
            images: [
              "https://github.com/germanter/dataAnalaystProjects/blob/main/assets/img2X.jpg?raw=true"
            ]
        },
        {
            title: { en: "3. Dumbux.com: Client-Side Gaming Hub", az: "3. Dumbux.com: Client-Side Oyun Mərkəzi" },
            subtitle: "",
            links: [
                { label: { en: "Live App", az: "Canlı Tətbiq" }, url: "https://dumbux.com" },
                { label: "GitHub Repo", url: "https://github.com/germanter/sandboxSite" }
            ],
            paragraphs: [],
            bullets: {
                en: [
                "**The Goal:** Build and deploy a production-ready, interactive web application.",
                "**The Execution:** Developed a responsive hub for HTML5-based games using **JavaScript, HTML, CSS, and Tailwind**. Handled DOM manipulation, state management for client-side gaming, and deployed it on a custom domain. Optimized for both desktop and mobile layouts."
                ],
                az: [
                    "**Məqsəd:** İstehsala hazır, interaktiv veb tətbiq qurmaq və yerləşdirmək.",
                    "**İcra:** **JavaScript, HTML, CSS və Tailwind** ilə HTML5 oyunları üçün responsiv mərkəz hazırlanıb. DOM idarəetməsi və client-side oyun state-i işlənib, xüsusi domendə yerləşdirilib. Həm desktop, həm də mobil görünüş üçün optimallaşdırılıb."
                ]
            },
            images: [
              "assets/dumbux.jpg",
              "https://i.postimg.cc/dts1cT0S/shoot-The-Orbs2d.webp",
              "https://i.postimg.cc/9QSF98Y1/crazy-Drone.webp"
            ]
        },
        {
            title: { en: "4. Isometric 2D Runner Game (Unity)", az: "4. İzometrik 2D Runner Oyunu (Unity)" },
            subtitle: "",
            links: [
                { label: { en: "Showcase Repo", az: "Nümayiş Repo" }, url: "https://github.com/germanter/unityRunner2d" }
            ],
            paragraphs: [],
            bullets: {
                en: [
                "**The Goal:** Build a 2D game that simulates an isometric 3D environment while maintaining high frame rates.",
                "**The Execution:** Developed in **Unity and C#**. Focused heavily on system performance and memory management by engineering **Object Pooling** and **First-In-First-Out (FIFO)** queue systems to prevent memory leaks during continuous asset generation."
                ],
                az: [
                    "**Məqsəd:** Yüksək kadr tezliyini qoruyaraq izometrik 3D mühiti imitasiya edən 2D oyun yaratmaq.",
                    "**İcra:** **Unity və C#** ilə hazırlanıb. Davamlı obyekt yaradılması zamanı yaddaş sızmasının qarşısını almaq üçün **Object Pooling** və **First-In-First-Out (FIFO)** növbə sistemləri qurularaq performans və yaddaş idarəetməsinə xüsusi diqqət yetirilib."
                ]
            },
            images: [
              "https://github.com/germanter/unityRunner2d/blob/main/assets/road1.jpg?raw=true",
              "https://github.com/germanter/unityRunner2d/blob/main/assets/road2.jpg?raw=true"
            ]
        }
    ],
    lab: [
        {
            title: { en: "Radar & Flight Simulation", az: "Radar və Uçuş Simulyasiyası" },
            subtitle: { en: "Physics/Flight Simulation System", az: "Fizika və uçuş simulyasiyası sistemi" },
            links: [
              {label:"Github Repo" ,url:"https://github.com/germanter/python-radar-simulation"}
            ],
            paragraphs: [],
            bullets: {
                en: [
                "Engineered a simulation handling complex state logic for military radar tracking, missile trajectories, and fighter jet interactions."
                ],
                az: [
                    "Hərbi radar izləməsi, raket trayektoriyaları və qırıcı təyyarə qarşılıqlı təsirləri üçün mürəkkəb state məntiqini idarə edən simulyasiya hazırlanıb."
                ]
            },
            images: [
              "https://github.com/germanter/python-radar-simulation/blob/main/preview2D.png?raw=true",
              "https://github.com/germanter/python-radar-simulation/blob/main/preview3D.png?raw=true"
            ] // Put your screenshots or GIF paths here!
        },
        {
            title: { en: "Student-Tools Web App", az: "Student-Tools Veb Tətbiqi" },
            subtitle: "",
            links: [],
            paragraphs: [],
            bullets: {
                en: [
                "A client-side utility suite for university students (PDF converters, math tools). Integrated **Groq API** for AI functionality, mapping out the architecture for a Backend-For-Frontend (BFF) to securely handle API keys."
                ],
                az: [
                    "Universitet tələbələri üçün client-side alətlər toplusu (PDF çeviriciləri, riyaziyyat alətləri). AI funksionallığı üçün **Groq API** inteqrasiya edilib və API açarlarını təhlükəsiz saxlamaq üçün Backend-For-Frontend (BFF) arxitekturası planlaşdırılıb."
                ]
            },
            images: [
              "assets/cosmix.png"
            ]
        },
        {
            title: { en: "Cross-Platform Micro-Chat", az: "Çarpaz Platformalı Mikro-Çat" },
            subtitle: "",
            links: [],
            paragraphs: [],
            bullets: {
                en: [
                "Built an experimental chat pipeline connecting a native **Kotlin** Android app and a **Swift** iOS app, routed through a custom **Node.js** backend."
                ],
                az: [
                    "Native **Kotlin** Android tətbiqini və **Swift** iOS tətbiqini xüsusi **Node.js** backend-i üzərindən birləşdirən eksperimental çat pipeline-ı qurulub."
                ]
            },
            images: [
              "https://i.postimg.cc/kgTkRyhx/chat2.png"
            ]
        }
    ]
};
