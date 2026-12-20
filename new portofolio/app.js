/* ==========================================================================
   Muhammed Colak — Software Engineer Portfolio Interactive Controller
   ========================================================================== */

(() => {
  "use strict";

  const I18N = {
    ar: {
      "nav.home": "الرئيسية",
      "nav.about": "من أنا",
      "nav.services": "الخدمات",
      "nav.projects": "أعمالي",
      "nav.faq": "الأسئلة الشائعة",
      "nav.contact": "تواصل معي",
      "nav.cta": "استشارة مجانية",

      "hero.badge": "متاح للعمل عن بُعد والاستشارات التقنية",
      "hero.name": "محمد جولاق",
      "hero.role": "مهندس برمجيات ومعمار أنظمة الويب",
      "hero.subtitle":
        "أصمم وأبني أنظمة برمجية متكاملة (Full-Stack)، منصات CRM وERP، وواجهات API قابلة للتوسع تساعد الشركات والأفراد على تحويل الأفكار المعقدة إلى منتجات رقمية موثوقة وعالية الأداء.",
      "hero.ctaProjects": "استعرض أعمالي",
      "hero.ctaContact": "تواصل معي",
      "hero.stat1": "مشروع وتدريب ناجح",
      "hero.stat2": "الأول على دفعة برمجة الحاسوب",
      "hero.stat3": "بداية الشغف البرمجي",

      "stack.backend": "الواجهة الخلفية والأنظمة",
      "stack.frontend": "الواجهات والتجربة",
      "stack.cloud": "الربط والسحابة",

      "about.kicker": "// من أنا",
      "about.title": "رحلة هندسة البرمجيات وبناء الأنظمة",
      "about.subtitle":
        "من شغف التعلم الذاتي في 2017 والعمل في تطوير البرمجيات منذ 2022، إلى التخرج بالمركز الأول في برمجة الحاسوب 2023 والوصول للسنة الرابعة في هندسة الحاسوب.",
      "about.storyTitle": "أنا محمد جولاق، مهندس برمجيات.",
      "about.storyP1":
        "بدأت رحلتي في عام 2017 وأنا طالب في المرحلة الثانوية بتعلم تصميم واجهات الويب (HTML, CSS, JS) ذاتياً. وفي عام 2023 تخرجت من قسم برمجة الحاسوب بالمركز الأول على دفعتي، والتحقت في العام نفسه بقسم هندسة الحاسوب في تركيا حيث أدرس الآن في السنة الرابعة.",
      "about.storyP2":
        "منذ عام 2022 وأنا أعمل بشكل فعلي في مجال تطوير البرمجيات، وانطلقت في سوق العمل عن بُعد مع شركات متعددة، متخصصاً في بناء الأنظمة المعقدة مثل أنظمة إدارة العملاء (CRM)، الأنظمة المحاسبية، وحلول إدارة الشركات، إلى جانب تطوير مواقع قوية للشركات الناشئة.",
      "about.quote":
        "أؤمن أن الكود النظيف هو أساس النجاح. عندما لا أكون مشغولاً بالبرمجة، ستجدني غالباً أقرأ أو أكتب.",
      "about.projectsCount": "مشروع وتدريب ناجح",
      "about.timelineTitle": "محطات رئيسية",
      "about.tl1Title": "البداية الذاتية",
      "about.tl1Desc": "تعلم أساسيات الويب (HTML, CSS, JS) في المرحلة الثانوية.",
      "about.tl2Title": "انطلاق العمل في تطوير البرمجيات",
      "about.tl2Desc": "بدء العمل المهني في مجال تطوير البرمجيات وبناء الأنظمة والمواقع منذ عام 2022.",
      "about.tl3Title": "الأول على الدفعة ودخول هندسة الحاسوب",
      "about.tl3Desc":
        "التخرج من قسم برمجة الحاسوب بالمركز الأول على الدفعة، والالتحاق في العام نفسه بقسم هندسة الحاسوب.",
      "about.tl4Title": "السنة الرابعة هندسة حاسوب ومطور أنظمة",
      "about.tl4Desc":
        "أدرس حالياً في السنة الرابعة بقسم هندسة الحاسوب بالتوازي مع تطوير أنظمة CRM والمحاسبة وواجهات APIs.",
      "about.trainingTitle": "تمكين الشباب والتدريب التقني",
      "about.trainingDesc":
        "بالتعاون مع منظمات دولية ومحلية مثل اليونيسيف (UNICEF) وجمعية Habitat والهلال الأحمر التركي، ساهمت في تدريب آلاف الشباب عبر ورش عمل ومعسكرات تفاعلية في المجالات التالية:",
      "about.tr1Title": "الذكاء الاصطناعي (AI)",
      "about.tr1Desc": "تسخير التقنيات الحديثة في الحياة العملية",
      "about.tr2Title": "البلوكتشين (Blockchain)",
      "about.tr2Desc": "فهم مستقبل التعاملات الرقمية",
      "about.tr3Title": "أدوات جوجل (Google Tools)",
      "about.tr3Desc": "تعزيز الإنتاجية الرقمية للفرق",
      "about.tr4Title": "ريادة الأعمال",
      "about.tr4Desc": "بناء عقلية المشاريع الناشئة من الصفر",

      "services.kicker": "// الخدمات",
      "services.title": "ماذا أقدم لك؟",
      "services.subtitle":
        "من تطوير الأنظمة المعقدة إلى إدارة البنية التحتية السحابية، أضع خبرتي الهندسية لتكون جسراً لنجاح مشروعك.",
      "services.s1Title": "تطوير حلول الويب المتقدمة",
      "services.s1Desc":
        "بناء تطبيقات ويب متكاملة (Full-Stack) وأنظمة إدارة مخصصة (مثل CRM وERP) بمساعدة أدوات الذكاء الاصطناعي لتسريع التطوير ورفع جودة الاختبارات، مع كود نظيف وقابل للتوسع وأداء عالٍ.",
      "services.s2Title": "برمجة وربط الواجهات (API Integration)",
      "services.s2Desc":
        "بناء واجهات برمجية (APIs) آمنة وقابلة للتوسع باستخدام PHP Laravel بمساعدة الذكاء الاصطناعي، مع ربط سلس لخدمات OpenAI API وبوابات الدفع الإلكتروني وWhatsApp API وحلول التخزين السحابي لأتمتة العمليات الذكية.",
      "services.s3Title": "الاستشارات والتخطيط التقني",
      "services.s3Desc":
        "اختيار التقنيات الأنسب (Tech Stack)، رسم هيكلية النظام (Architecture)، وتحليل المتطلبات بمساعدة الذكاء الاصطناعي لتسريع النمذجة وتفادي الأخطاء الشائعة، مما يضع مشروعك على مسار النجاح منذ اليوم الأول.",
      "services.s4Title": "إدارة السحابة والاستضافة (Cloud & Hosting)",
      "services.s4Desc":
        "إدارة شاملة للبنية التحتية الرقمية من النطاقات والاستضافات والسيرفرات والبريد الإلكتروني للشركات، مع الاستعانة بأدوات المراقبة والتحليل بالذكاء الاصطناعي لرصد الأعطال مبكراً وضمان استقرار التشغيل دون انقطاع.",

      "projects.kicker": "// أعمالي",
      "projects.title": "إنجازات تتحدث عن نفسها",
      "projects.subtitle":
        "نماذج حقيقية لمشاريع تم تحويلها من مجرد أفكار إلى أنظمة ومنصات تعمل بكفاءة على أرض الواقع.",
      "projects.filterAll": "الكل (8)",
      "projects.filterCrm": "أنظمة CRM",
      "projects.filterCms": "منصات CMS",
      "projects.filterWeb": "مواقع شركات",
      "projects.viewDetails": "عرض التفاصيل",
      "projects.highlightsLabel": "أبرز المميزات الهندسية",

      "brands.kicker": "// عملائي",
      "brands.title": "عملاء سعدت بالعمل معهم",
      "brands.subtitle":
        "أفتخر بشراكتي مع الشركات الناشئة والمؤسسات التي وثقت بي لتحويل أفكارها الرقمية إلى واقع ملموس.",

      "faq.kicker": "// الأسئلة الشائعة",
      "faq.title": "هل لديك أي سؤال؟",
      "faq.subtitle": "إجابات واضحة لأكثر الأسئلة تكراراً حول الخدمات، التقنيات، وآلية العمل.",

      "cta.kicker": "// استشارة تقنية مجانية",
      "cta.title": "هل أنت مستعد لتحويل فكرتك إلى واقع؟ استشر مجاناً.",
      "cta.desc":
        "لا تترك أفكارك على الأوراق فقط. دعنا نناقش تفاصيل مشروعك ونرسم خارطة طريق تقنية لنجاحه، دون أي التزام مادي.",
      "cta.button": "احجز استشارة مجانية الآن",

      "contact.kicker": "// لنبدأ العمل معاً",
      "contact.title": "هل لديك مشروع في ذهنك أو فكرة تود مناقشتها؟",
      "contact.desc":
        "أنا متاح دائماً للحديث عن كيف يمكنني مساعدتك في بناء نظامك أو موقعك القادم. لا تتردد في مراسلتي.",
      "contact.locationLabel": "أقيم في",
      "contact.locationVal": "تركيا (متاح عن بُعد عالمياً)",
      "contact.whatsappLabel": "واتساب / هاتف",
      "contact.emailLabel": "البريد الإلكتروني",
      "contact.copy": "نسخ",
      "contact.copied": "تم نسخ البريد بنجاح",
      "contact.formTitle": "أرسل لي رسالة",
      "contact.nameLabel": "الاسم الكامل *",
      "contact.namePlaceholder": "محمد أحمد",
      "contact.emailInputLabel": "الايميل *",
      "contact.phoneLabel": "رقم الهاتف *",
      "contact.messageLabel": "الرسالة *",
      "contact.messagePlaceholder": "اكتب تفاصيل فكرتك أو مشروعك هنا...",
      "contact.submit": "إرسال الرسالة",

      "footer.quote": '"البرمجة ليست مجرد كتابة أكواد، بل هي فن إيجاد الحلول."'
    },
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.projects": "Projects",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.cta": "Free Consultation",

      "hero.badge": "Available for Remote Work & Tech Consulting",
      "hero.name": "Muhammed Colak",
      "hero.role": "Software Engineer & Web Systems Architect",
      "hero.subtitle":
        "I design and engineer full-stack web applications, custom CRM & ERP systems, and scalable APIs that help businesses turn complex operations into reliable, high-performance digital products.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Get in Touch",
      "hero.stat1": "Projects & Trainings",
      "hero.stat2": "1st Rank — Computer Prog.",
      "hero.stat3": "Coding Since 2017",

      "stack.backend": "Backend & Systems",
      "stack.frontend": "Frontend & UI",
      "stack.cloud": "Integrations & Cloud",

      "about.kicker": "// ABOUT ME",
      "about.title": "Engineering Journey & Systems Architecture",
      "about.subtitle":
        "From self-taught web fundamentals in 2017 and working in software development since 2022, to graduating 1st in Computer Programming (2023) and now studying 4th-year Computer Engineering.",
      "about.storyTitle": "I'm Muhammed Colak, a Software Engineer.",
      "about.storyP1":
        "I started my journey in 2017 during high school, self-teaching HTML, CSS, and JavaScript. In 2023, I graduated 1st in my class in Computer Programming and enrolled in the Computer Engineering department the same year, where I am currently a 4th-year student.",
      "about.storyP2":
        "I have been working in software development since 2022, partnering remotely with multiple companies to architect complex CRM systems, multi-currency accounting platforms, and scalable business portals.",
      "about.quote":
        "I believe clean code is the foundation of long-term success. Away from the keyboard, you will usually find me reading or writing.",
      "about.projectsCount": "Projects & Trainings",
      "about.timelineTitle": "Key Milestones",
      "about.tl1Title": "Self-Taught Foundations",
      "about.tl1Desc": "Mastered core front-end web technologies (HTML, CSS, JS) in high school.",
      "about.tl2Title": "Software Development Career",
      "about.tl2Desc": "Working professionally in software development since 2022, building production web apps.",
      "about.tl3Title": "1st Rank Graduation & Computer Engineering",
      "about.tl3Desc":
        "Graduated 1st in class in Computer Programming in 2023 and entered Computer Engineering the same year.",
      "about.tl4Title": "4th Year Computer Eng. & Systems Developer",
      "about.tl4Desc":
        "Currently a 4th-year Computer Engineering student while building CRM, accounting, and API platforms.",
      "about.trainingTitle": "Youth Empowerment & Tech Training",
      "about.trainingDesc":
        "As a knowledge partner with UNICEF, Habitat Association, and the Turkish Red Crescent, I have trained thousands of youth through interactive workshops and bootcamps covering:",
      "about.tr1Title": "Artificial Intelligence (AI)",
      "about.tr1Desc": "Applying modern AI tools in real workflows",
      "about.tr2Title": "Blockchain",
      "about.tr2Desc": "Understanding decentralized digital transactions",
      "about.tr3Title": "Google Tools",
      "about.tr3Desc": "Boosting digital productivity for teams",
      "about.tr4Title": "Entrepreneurship",
      "about.tr4Desc": "Building startup mindsets from zero to launch",

      "services.kicker": "// SERVICES",
      "services.title": "What I Deliver",
      "services.subtitle":
        "From mission-critical internal platforms to cloud infrastructure management, I bridge engineering depth with business impact.",
      "services.s1Title": "Full-Stack Web & Custom Systems",
      "services.s1Desc":
        "End-to-end web applications and bespoke CRM/ERP systems engineered with AI-assisted workflows to accelerate delivery, strengthen testing, and keep code clean and scalable.",
      "services.s2Title": "API Engineering & Integrations",
      "services.s2Desc":
        "Secure, scalable REST APIs built with PHP Laravel and AI-assisted engineering, seamlessly connecting OpenAI API, payment gateways, WhatsApp API, and cloud storage for smart automation.",
      "services.s3Title": "Technical Consulting & Architecture",
      "services.s3Desc":
        "Selecting the right tech stack, designing resilient system architecture, and scoping requirements with AI-assisted analysis and rapid prototyping to prevent costly mistakes from day one.",
      "services.s4Title": "Cloud, Hosting & Infrastructure",
      "services.s4Desc":
        "Complete management of domains, servers, cloud hosting, and corporate email, enhanced with AI-assisted monitoring and diagnostics to detect issues early and ensure zero-downtime reliability.",

      "projects.kicker": "// SELECTED WORK",
      "projects.title": "Systems Built for Production",
      "projects.subtitle":
        "Real-world platforms engineered from initial concept into live systems serving businesses and thousands of users.",
      "projects.filterAll": "All (8)",
      "projects.filterCrm": "CRM Systems",
      "projects.filterCms": "CMS Platforms",
      "projects.filterWeb": "Corporate Web",
      "projects.viewDetails": "Case Study",
      "projects.highlightsLabel": "Engineering Highlights",

      "brands.kicker": "// CLIENTS",
      "brands.title": "Teams & Brands I've Partnered With",
      "brands.subtitle":
        "Proud to collaborate with startups and enterprises that trusted me to bring their digital products to life.",

      "faq.kicker": "// FAQ",
      "faq.title": "Frequently Asked Questions",
      "faq.subtitle": "Clear answers about workflow, technologies, hosting, and pricing.",

      "cta.kicker": "// FREE TECH CONSULTATION",
      "cta.title": "Ready to turn your idea into production software?",
      "cta.desc":
        "Don't leave your product on paper. Let's discuss your requirements and map out a clear technical roadmap with zero obligation.",
      "cta.button": "Book Free Consultation",

      "contact.kicker": "// LET'S WORK TOGETHER",
      "contact.title": "Have a project in mind or an architecture challenge?",
      "contact.desc":
        "I'm always open to discussing how we can build your next platform or web system. Reach out directly anytime.",
      "contact.locationLabel": "Based in",
      "contact.locationVal": "Turkey (Working Remotely Worldwide)",
      "contact.whatsappLabel": "WhatsApp / Phone",
      "contact.emailLabel": "Email",
      "contact.copy": "Copy",
      "contact.copied": "Email copied to clipboard",
      "contact.formTitle": "Send a Message",
      "contact.nameLabel": "Full Name *",
      "contact.namePlaceholder": "John Doe",
      "contact.emailInputLabel": "Email *",
      "contact.phoneLabel": "Phone Number *",
      "contact.messageLabel": "Message *",
      "contact.messagePlaceholder": "Tell me about your project scope and timeline...",
      "contact.submit": "Send Message",

      "footer.quote": '"Programming is not just writing code; it is the art of engineering solutions."'
    },
    tr: {
      "nav.home": "Ana Sayfa",
      "nav.about": "Hakkımda",
      "nav.services": "Hizmetler",
      "nav.projects": "Projeler",
      "nav.faq": "SSS",
      "nav.contact": "İletişim",
      "nav.cta": "Ücretsiz Danışmanlık",

      "hero.badge": "Uzaktan Çalışma ve Teknik Danışmanlık İçin Uygun",
      "hero.name": "Muhammed Çolak",
      "hero.role": "Yazılım Mühendisi & Web Sistemleri Mimarı",
      "hero.subtitle":
        "Şirketlerin ve girişimlerin karmaşık iş süreçlerini güvenilir, yüksek performanslı dijital ürünlere dönüştürmek için uçtan uca (Full-Stack) web uygulamaları, özel CRM/ERP sistemleri ve ölçeklenebilir API'ler geliştiriyorum.",
      "hero.ctaProjects": "Projeleri İncele",
      "hero.ctaContact": "İletişime Geç",
      "hero.stat1": "Başarılı Proje ve Eğitim",
      "hero.stat2": "Bilgisayar Prog. Dönem 1.si",
      "hero.stat3": "2017'den Beri Kodlama",

      "stack.backend": "Backend ve Sistemler",
      "stack.frontend": "Frontend ve Arayüz",
      "stack.cloud": "Entegrasyon ve Bulut",

      "about.kicker": "// HAKKIMDA",
      "about.title": "Yazılım Mühendisliği Yolculuğum ve Sistem Mimarisi",
      "about.subtitle":
        "2017'deki bireysel öğrenmeden 2022'de başlayan yazılım geliştirme kariyerine, 2023 Bilgisayar Programcılığı bölüm birinciliğine ve bugün Bilgisayar Mühendisliği 4. sınıfa uzanan yolculuk.",
      "about.storyTitle": "Ben Muhammed Çolak, Yazılım Mühendisiyim.",
      "about.storyP1":
        "Yolculuğuma 2017 yılında lise öğrencisiyken HTML, CSS ve JavaScript'i kendi kendime öğrenerek başladım. 2023 yılında Bilgisayar Programcılığı bölümünden dönem birincisi olarak mezun oldum ve aynı yıl Bilgisayar Mühendisliği bölümüne geçiş yaptım; şu an 4. sınıf öğrencisiyim.",
      "about.storyP2":
        "2022 yılından bu yana aktif olarak yazılım geliştirme alanında çalışıyorum. Uzaktan çalışma modeliyle birçok şirket için CRM sistemleri, çoklu para birimli muhasebe yazılımları ve kurumsal web platformları geliştiriyorum.",
      "about.quote":
        "Temiz kodun uzun vadeli başarının temeli olduğuna inanıyorum. Kod yazmadığım zamanlarda genellikle okuyor veya yazıyorum.",
      "about.projectsCount": "Proje ve Eğitim",
      "about.timelineTitle": "Önemli Dönüm Noktaları",
      "about.tl1Title": "Kendi Kendine Öğrenme",
      "about.tl1Desc": "Lise döneminde temel web teknolojilerini (HTML, CSS, JS) öğrenerek ilk adımı attım.",
      "about.tl2Title": "Yazılım Geliştirme Kariyeri",
      "about.tl2Desc": "2022 yılından bu yana yazılım geliştirme alanında aktif olarak projeler üretiyorum.",
      "about.tl3Title": "Bölüm 1.liği ve Bilgisayar Mühendisliği",
      "about.tl3Desc":
        "2023'te Bilgisayar Programcılığı bölümünden 1.likle mezun oldum ve aynı yıl Bilgisayar Mühendisliği bölümüne girdim.",
      "about.tl4Title": "Bilgisayar Müh. 4. Sınıf & Sistem Geliştirici",
      "about.tl4Desc":
        "Şu an Bilgisayar Mühendisliği 4. sınıfta eğitimime devam ederken CRM, muhasebe ve API sistemleri geliştiriyorum.",
      "about.trainingTitle": "Gençlerin Güçlendirilmesi ve Teknoloji Eğitimleri",
      "about.trainingDesc":
        "UNICEF, Habitat Derneği ve Türk Kızılay gibi saygın kurumlarla bilgi ortağı olarak yürüttüğüm interaktif atölye ve kamplarla binlerce gence şu alanlarda eğitim verdim:",
      "about.tr1Title": "Yapay Zeka (AI)",
      "about.tr1Desc": "Modern yapay zeka araçlarını iş süreçlerinde verimli kullanma",
      "about.tr2Title": "Blokzincir (Blockchain)",
      "about.tr2Desc": "Merkeziyetsiz dijital işlemlerin geleceğini anlama",
      "about.tr3Title": "Google Araçları",
      "about.tr3Desc": "Ekipler için dijital üretkenliği artırma",
      "about.tr4Title": "Girişimcilik",
      "about.tr4Desc": "Sıfırdan startup vizyonu ve iş modeli oluşturma",

      "services.kicker": "// HİZMETLER",
      "services.title": "Size Neler Sunuyorum?",
      "services.subtitle":
        "Karmaşık iş yazılımlarından bulut altyapı yönetimine kadar, mühendislik deneyimimi projenizin başarısına dönüştürüyorum.",
      "services.s1Title": "İleri Düzey Web ve Özel Sistem Geliştirme",
      "services.s1Desc":
        "Yapay zeka destekli geliştirme süreçleriyle hızlandırılmış, test kalitesi güçlendirilmiş ve temiz, ölçeklenebilir kod yapısına sahip uçtan uca (Full-Stack) web uygulamaları ve özel CRM/ERP sistemleri.",
      "services.s2Title": "API Mühendisliği ve Entegrasyonlar",
      "services.s2Desc":
        "Yapay zeka destekli mühendislik ve PHP Laravel ile güvenli, ölçeklenebilir REST API'ler geliştiriyor; akıllı otomasyon için OpenAI API, ödeme sistemleri, WhatsApp API ve bulut depolama servislerini entegre ediyorum.",
      "services.s3Title": "Teknik Danışmanlık ve Mimari Planlama",
      "services.s3Desc":
        "Yapay zeka destekli analiz ve hızlı prototipleme ile doğru teknoloji yığınını (Tech Stack) seçiyor, sağlam sistem mimarisi tasarlıyor ve projenizi ilk günden maliyetli hatalardan koruyorum.",
      "services.s4Title": "Bulut, Sunucu ve Hosting Yönetimi",
      "services.s4Desc":
        "Alan adı, sunucu, bulut hosting ve kurumsal e-posta altyapısının uçtan uca yönetimi; yapay zeka destekli izleme ve arıza analiziyle sorunları erken tespit ederek kesintisiz çalışma sağlıyorum.",

      "projects.kicker": "// PROJELERİM",
      "projects.title": "Üretim Ortamında Çalışan Sistemler",
      "projects.subtitle":
        "Fikirden gerçeğe dönüştürülmüş, şirketlere ve binlerce kullanıcıya aktif hizmet veren gerçek projeler.",
      "projects.filterAll": "Tümü (8)",
      "projects.filterCrm": "CRM Sistemleri",
      "projects.filterCms": "CMS Platformları",
      "projects.filterWeb": "Kurumsal Web",
      "projects.viewDetails": "Detayları Gör",
      "projects.highlightsLabel": "Öne Çıkan Mühendislik Özellikleri",

      "brands.kicker": "// MÜŞTERİLERİM",
      "brands.title": "Birlikte Çalıştığım Markalar",
      "brands.subtitle":
        "Dijital vizyonlarını gerçeğe dönüştürmek için bana güvenen girişimler ve kurumlarla çalışmaktan gurur duyuyorum.",

      "faq.kicker": "// SIKÇA SORULAN SORULAR",
      "faq.title": "Aklınıza Takılan Sorular",
      "faq.subtitle": "Süreç, kullanılan teknolojiler, sunucu yönetimi ve fiyatlandırma hakkında net yanıtlar.",

      "cta.kicker": "// ÜCRETSİZ TEKNİK DANIŞMANLIK",
      "cta.title": "Fikrinizi gerçek bir yazılıma dönüştürmeye hazır mısınız?",
      "cta.desc":
        "Projelerinizi sadece kağıt üzerinde bırakmayın. Hiçbir taahhüt olmadan ihtiyaçlarınızı konuşalım ve net bir teknik yol haritası çıkaralım.",
      "cta.button": "Ücretsiz Danışmanlık Al",

      "contact.kicker": "// BİRLİKTE ÇALIŞALIM",
      "contact.title": "Aklınızda bir proje veya teknik bir ihtiyaç mı var?",
      "contact.desc":
        "Bir sonraki web platformunuzu veya özel yönetim sisteminizi nasıl hayata geçirebileceğimizi konuşmak için bana dilediğiniz zaman ulaşabilirsiniz.",
      "contact.locationLabel": "Konum",
      "contact.locationVal": "Türkiye (Tüm Dünyaya Uzaktan Hizmet)",
      "contact.whatsappLabel": "WhatsApp / Telefon",
      "contact.emailLabel": "E-posta",
      "contact.copy": "Kopyala",
      "contact.copied": "E-posta panoya kopyalandı",
      "contact.formTitle": "Mesaj Gönderin",
      "contact.nameLabel": "Ad Soyad *",
      "contact.namePlaceholder": "Ahmet Yılmaz",
      "contact.emailInputLabel": "E-posta *",
      "contact.phoneLabel": "Telefon Numarası *",
      "contact.messageLabel": "Mesajınız *",
      "contact.messagePlaceholder": "Projenizin kapsamı ve hedefleri hakkında kısaca bilgi verin...",
      "contact.submit": "Mesajı Gönder",

      "footer.quote": '"Programlama sadece kod yazmak değil, çözüm üretme sanatıdır."'
    }
  };

  const PROJECTS = [
    {
      id: "serva2z-crm",
      category: "crm",
      badge: "CRM & Accounting",
      image: "./assets/images/project/Serva2z.png",
      stack: ["Laravel", "MySQL", "Google Drive API", "Multi-Currency"],
      ar: {
        title: "نظام Serva2z: حل شامل لإدارة العقارات والمحاسبة",
        desc: "نظام CRM ومحاسبة متكامل لقطاع العقارات يدير العملاء والمحافظ المالية بثلاث عملات مع تتبع الحوالات والأرشفة السحابية.",
        highlights: [
          "محافظ مالية بثلاث عملات مختلفة مع تتبع دقيق للحوالات والرصيد.",
          "ربط برمجي مباشر مع Google Drive API لأرشفة العقود والمستندات سحابياً.",
          "أدوات تنظيم اجتماعات الموظفين ورفع كفاءة التشغيل الداخلي."
        ]
      },
      en: {
        title: "Serva2z: Real Estate CRM & Multi-Currency Accounting",
        desc: "End-to-end real estate CRM and accounting platform managing clients, 3-currency financial wallets, transfers, and cloud contract archiving.",
        highlights: [
          "3-currency financial ledger with accurate transfer tracking.",
          "Google Drive API integration for automated cloud contract archiving.",
          "Internal team meeting scheduling and operational workflow tools."
        ]
      },
      tr: {
        title: "Serva2z: Gayrimenkul CRM ve Çoklu Para Birimli Muhasebe Sistemi",
        desc: "Gayrimenkul sektörü için geliştirilmiş; müşteri yönetimi, 3 farklı para biriminde finansal cüzdanlar, transfer takibi ve bulut sözleşme arşivlemesi sunan bütünleşik sistem.",
        highlights: [
          "3 farklı para biriminde bakiye ve para transferi takibi sunan finansal altyapı.",
          "Sözleşmelerin otomatik bulut arşivlemesi için Google Drive API entegrasyonu.",
          "Ekip içi toplantı planlama ve operasyonel verimlilik araçları."
        ]
      }
    },
    {
      id: "pkhub-crm",
      category: "crm",
      badge: "EdTech CRM",
      image: "./assets/images/project/PKHUB CRM.png",
      stack: ["PHP Laravel", "MySQL", "Role-Based Access", "Finance"],
      ar: {
        title: "منصة PKHub: نظام إدارة الطلاب والقبولات الجامعية",
        desc: "نظام CRM متخصص للاستشارات التعليمية يدير دورة حياة الطالب الدولي من تقديم الطلبات وحتى متابعة الأقساط والدفعات.",
        highlights: [
          "إدارة آلاف الملفات الأكاديمية وطلبات القبول في الجامعات العالمية.",
          "متابعة الأقساط والدفعات المالية وحالة التسجيل خطوة بخطوة.",
          "لوحة تحكم بصلاحيات متعددة لفرق الاستشارات والمتابعة."
        ]
      },
      en: {
        title: "PKHub CRM: Student Admissions & Lifecycle Platform",
        desc: "Specialized educational consulting CRM managing the complete international student lifecycle from applications to tuition installments.",
        highlights: [
          "Structured tracking for thousands of student academic files and applications.",
          "Tuition fee, installment, and payment lifecycle monitoring.",
          "Role-based dashboards tailored for advisors and finance teams."
        ]
      },
      tr: {
        title: "PKHub CRM: Öğrenci Başvuru ve Üniversite Kabul Yönetimi",
        desc: "Eğitim danışmanlığı sektörü için uluslararası öğrencilerin başvuru, kayıt ve taksit süreçlerini uçtan uca yöneten özel CRM platformu.",
        highlights: [
          "Binlerce uluslararası öğrenci dosyası ve üniversite başvurusunun düzenli takibi.",
          "Öğrenim ücretleri, taksitler ve ödeme planlarının adım adım kontrolü.",
          "Danışmanlar ve finans ekipleri için rol tabanlı yönetim panelleri."
        ]
      }
    },
    {
      id: "pkhub-cms",
      category: "cms",
      badge: "CMS + AI Chatbot",
      image: "./assets/images/project/PKHUB second Website.png",
      stack: ["Laravel CMS", "AI Chatbot", "SEO", "Email Automation"],
      ar: {
        title: "نظام إدارة محتوى CMS مخصص لشركة PKHub",
        desc: "منصة CMS متطورة تضم روبوت محادثة (Chatbot) لخدمة الطلاب على مدار الساعة، فلاتر بحث ذكية، وإدارة الويبنارز مع تذكيرات بريدية.",
        highlights: [
          "Chatbot مدمج لخدمة الطلاب والإجابة عن استفساراتهم على مدار الساعة.",
          "نظام فلترة ذكي وسريع للوصول إلى التخصصات المناسبة، وصديق لمحركات البحث SEO.",
          "إدارة الندوات (Webinars) مع إرسال إيميلات تذكير آلية للمسجلين."
        ]
      },
      en: {
        title: "PKHub Custom CMS & 24/7 Student AI Chatbot",
        desc: "Modern custom CMS featuring a 24/7 student chatbot, smart major filtering, SEO architecture, and automated webinar email reminders.",
        highlights: [
          "Embedded 24/7 chatbot assisting prospective international students.",
          "Fast, SEO-friendly program and major discovery engine.",
          "Webinar management module with automated email reminder workflows."
        ]
      },
      tr: {
        title: "PKHub Özel CMS ve 7/24 Öğrenci Yapay Zeka Sohbet Botu",
        desc: "7/24 öğrenci destek chatbotu, akıllı bölüm filtreleme, SEO uyumlu mimari ve otomatik webinar hatırlatma e-postaları içeren özel CMS platformu.",
        highlights: [
          "Aday öğrencilere 7/24 anında yanıt veren entegre sohbet botu (Chatbot).",
          "Hızlı, SEO dostu program ve bölüm keşif motoru.",
          "Otomatik hatırlatma e-postaları gönderen webinar yönetim modülü."
        ]
      }
    },
    {
      id: "mshegypt-crm",
      category: "crm",
      badge: "Sales Pipeline CRM",
      image: "./assets/images/project/mshegypt CRM.png",
      stack: ["Laravel", "Sales Pipeline", "MySQL", "Analytics"],
      ar: {
        title: "نظام CRM لإدارة المبيعات والصفقات العقارية",
        desc: "نظام داخلي لشركة Egypt My Second Home ينظم دورة حياة المبيعات ويتتبع الصفقات وسجلات العملاء لرفع كفاءة الفريق البيعي.",
        highlights: [
          "تتبع صفقات البيع (Deals) عبر مراحلها المختلفة بوضوح تام.",
          "إدارة مركزية لسجلات العملاء ومتابعة الفرص البيعية.",
          "تقارير أداء تساعد الإدارة على متابعة معدلات الإغلاق."
        ]
      },
      en: {
        title: "MSH Egypt: Real Estate Sales Pipeline CRM",
        desc: "Internal sales management system for Egypt My Second Home built to track deals across pipeline stages and centralize client records.",
        highlights: [
          "Visual deal pipeline tracking from lead qualification to closing.",
          "Centralized client history and follow-up reminders for sales reps.",
          "Clear visibility into conversion velocity and active opportunities."
        ]
      },
      tr: {
        title: "MSH Egypt: Gayrimenkul Satış ve Fırsat Yönetimi CRM",
        desc: "Egypt My Second Home şirketi için satış süreçlerini aşama aşama takip eden ve müşteri kayıtlarını merkezileştiren dahili CRM sistemi.",
        highlights: [
          "İlk temastan satış kapanışına kadar görsel fırsat (Deals) takibi.",
          "Satış temsilcileri için merkezi müşteri geçmişi ve takip hatırlatıcıları.",
          "Dönüşüm hızı ve aktif satış fırsatları için net yönetim görünürlüğü."
        ]
      }
    },
    {
      id: "ops360-cms",
      category: "cms",
      badge: "Enterprise CMS",
      image: "./assets/images/project/OPS360 Website.png",
      stack: ["Custom CMS", "PHP", "Responsive UI", "SEO"],
      ar: {
        title: "نظام إدارة محتوى CMS مخصص لشركة OPS360",
        desc: "منصة إدارة محتوى مخصصة لشركة استشارات أعمال، تدير الخدمات، القطاعات التشغيلية، وملفات الخبراء بمرونة كاملة.",
        highlights: [
          "إدارة ديناميكية للخدمات الاستشارية والقطاعات التي تخدمها الشركة.",
          "ملفات تعريفية متكاملة لخبراء الشركة ومقالاتها.",
          "واجهة مؤسسية سريعة ومتجاوبة مع مختلف الأجهزة."
        ]
      },
      en: {
        title: "OPS360: Business Consulting Custom CMS",
        desc: "Custom content management platform for a business consulting firm managing services, industry sectors, and expert profiles.",
        highlights: [
          "Dynamic management of consulting services and target industry sectors.",
          "Dedicated expert directory and structured content publishing.",
          "Clean corporate UI optimized for speed across all viewports."
        ]
      },
      tr: {
        title: "OPS360: İş Danışmanlığı İçin Özel CMS Platformu",
        desc: "İş danışmanlığı firmasının hizmetlerini, faaliyet sektörlerini ve uzman profillerini esnek biçimde yönettiği özel içerik yönetim sistemi.",
        highlights: [
          "Danışmanlık hizmetleri ve hedef sektörlerin dinamik yönetimi.",
          "Uzman profilleri rehberi ve yapılandırılmış içerik yayınlama altyapısı.",
          "Tüm cihazlarda yüksek hız için optimize edilmiş kurumsal arayüz."
        ]
      }
    },
    {
      id: "pkhub-portal",
      category: "web",
      badge: "Search Portal",
      image: "./assets/images/project/PKHUB Website.png",
      stack: ["Search & Filter", "JavaScript", "Lead Capture", "UI/UX"],
      ar: {
        title: "بوابة PKHub: محرك بحث ذكي للجامعات والتخصصات",
        desc: "منصة تفاعلية للطلاب الدوليين تتيح استكشاف الجامعات والتخصصات حول العالم مع بحث وفلترة متقدمة ونماذج تسجيل مباشرة.",
        highlights: [
          "محرك بحث وفلترة متقدم وسريع حسب الجامعة والتخصص.",
          "تجربة مستخدم سلسة مصممة لتحويل الزوار إلى متقدمين فعليين.",
          "نماذج تواصل واستشارة متكاملة مع فريق القبول."
        ]
      },
      en: {
        title: "PKHub Portal: University & Major Search Engine",
        desc: "Interactive student discovery portal featuring fast multi-criteria filtering across global universities and direct lead capture.",
        highlights: [
          "Fast multi-filter search across universities, degrees, and countries.",
          "Conversion-focused UI guiding students from search to inquiry.",
          "Integrated consultation request forms."
        ]
      },
      tr: {
        title: "PKHub Portal: Üniversite ve Bölüm Arama Motoru",
        desc: "Uluslararası öğrencilerin dünya genelindeki üniversite ve bölümleri gelişmiş filtrelerle hızlıca keşfedebildiği etkileşimli web portalı.",
        highlights: [
          "Üniversite, derece ve ülkeye göre çok kriterli hızlı arama motoru.",
          "Ziyaretçileri başvuruya yönlendiren dönüşüm odaklı kullanıcı arayüzü.",
          "Kabul ekibiyle entegre danışmanlık talep formları."
        ]
      }
    },
    {
      id: "mshegypt-web",
      category: "web",
      badge: "Corporate Web",
      image: "./assets/images/project/mshegypt website.png",
      stack: ["HTML5 / CSS3", "JavaScript", "Lead Forms", "Responsive"],
      ar: {
        title: "واجهة تسويقية لشركة عقارات (MSH Egypt)",
        desc: "موقع تعريفي يعرض المشاريع العقارية بأسلوب بصري منظم مع معارض صور تفصيلية ونماذج تواصل استراتيجية للعملاء المحتملين.",
        highlights: [
          "عرض منظم للمشاريع العقارية والوحدات المتاحة.",
          "نماذج تواصل سريعة لجمع استفسارات العملاء المهتمين.",
          "تصميم متجاوب يبرز الصور والمواصفات بوضوح."
        ]
      },
      en: {
        title: "MSH Egypt: Real Estate Marketing Platform",
        desc: "Visual real estate showcase presenting property developments with structured galleries and strategic lead-capture forms.",
        highlights: [
          "Clean property showcase with detailed galleries and specs.",
          "High-conversion inquiry forms connected to sales workflows.",
          "Mobile-first responsive layout."
        ]
      },
      tr: {
        title: "MSH Egypt: Gayrimenkul Tanıtım ve Pazarlama Platformu",
        desc: "Gayrimenkul projelerini düzenli görsel galeriler ve stratejik müşteri talep formlarıyla sunan modern kurumsal vitrin sitesi.",
        highlights: [
          "Detaylı fotoğraf galerileri ve proje özellikleriyle şık emlak sunumu.",
          "Satış süreçlerine bağlı yüksek dönüşümlü iletişim formları.",
          "Mobil öncelikli tam duyarlı tasarım."
        ]
      }
    },
    {
      id: "nextmove-web",
      category: "web",
      badge: "Corporate Web",
      image: "./assets/images/project/next move website.png",
      stack: ["Corporate UI", "JavaScript", "Multi-Sector", "Performance"],
      ar: {
        title: "مجموعة Next Move: واجهة رقمية لشركة رائدة",
        desc: "الموقع الرسمي لمجموعة استثمارية كبرى في تركيا تضم شركات في قطاعي العقارات والتعليم بأسلوب مؤسسي احترافي.",
        highlights: [
          "هوية رقمية تعكس الثقل التجاري للمجموعة الاستثمارية.",
          "استعراض الشركات التابعة وتنوع الخدمات عبر القطاعات.",
          "أداء سريع وهيكلية تصفح واضحة للمستثمرين والشركاء."
        ]
      },
      en: {
        title: "Next Move Group: Corporate Investment Presence",
        desc: "Official digital presence for a major investment group in Turkey spanning real estate and education subsidiaries.",
        highlights: [
          "Executive corporate aesthetic tailored for investors and partners.",
          "Clear showcase of group subsidiaries and cross-sector services.",
          "Lightweight, high-speed front-end delivery."
        ]
      },
      tr: {
        title: "Next Move Grubu: Kurumsal Yatırım Platformu",
        desc: "Türkiye'de gayrimenkul ve eğitim sektörlerinde faaliyet gösteren büyük bir yatırım grubunun resmi kurumsal web sitesi.",
        highlights: [
          "Yatırımcılar ve iş ortakları için prestijli kurumsal tasarım dili.",
          "Grup şirketlerinin ve çok sektörlü hizmetlerin net sunumu.",
          "Hafif ve yüksek hızlı ön yüz performansı."
        ]
      }
    }
  ];

  const FAQS = [
    {
      ar: {
        q: "هل تقدم دعماً فنياً بعد تسليم المشروع؟",
        a: "بكل تأكيد. علاقتي بعملائي لا تنتهي عند التسليم. أقدم فترة دعم فني مجانية لضمان عمل النظام واستقراره، كما أوفر باقات صيانة شهرية وسنوية لإدارة السيرفرات والتحديثات المستمرة لضمان أمان موقعك."
      },
      en: {
        q: "Do you provide technical support after project delivery?",
        a: "Yes, definitely. Every project includes a post-launch support window to guarantee stability, plus optional monthly or annual maintenance plans for server care, updates, and security monitoring."
      },
      tr: {
        q: "Proje tesliminden sonra teknik destek sağlıyor musunuz?",
        a: "Kesinlikle. Her projede sistemin sorunsuz çalışmasını garanti altına alan ücretsiz bir destek süresi sunuyorum. Ayrıca sunucu yönetimi, güncellemeler ve güvenlik için aylık veya yıllık bakım paketleri de sağlıyorum."
      }
    },
    {
      ar: {
        q: "ما هي التقنيات التي تستخدمها في التطوير؟",
        a: "أعتمد بشكل أساسي على PHP Laravel لبناء أنظمة قوية وآمنة وقابلة للتوسع، مع أحدث تقنيات الواجهة الأمامية (HTML5, CSS3, JavaScript, Tailwind) لضمان تجربة مستخدم عصرية. ومع ذلك، أختار التقنية التي تخدم مصلحة المشروع أولاً."
      },
      en: {
        q: "What tech stack do you specialize in?",
        a: "My primary backend stack is PHP Laravel and MySQL for secure, scalable systems, paired with modern front-end technologies (JavaScript, HTML5, CSS3, Tailwind). Ultimately, I choose the stack that best fits your project's goals."
      },
      tr: {
        q: "Geliştirme süreçlerinde hangi teknolojileri kullanıyorsunuz?",
        a: "Güvenli ve ölçeklenebilir sistemler için ağırlıklı olarak PHP Laravel ve MySQL, ön yüzde ise modern JavaScript, HTML5, CSS3 ve Tailwind teknolojilerini kullanıyorum. Yine de her zaman projenin ihtiyacına en uygun teknolojiyi seçerim."
      }
    },
    {
      ar: {
        q: "ليس لدي خبرة في السيرفرات والاستضافة، هل تساعدني في ذلك؟",
        a: "نعم، هذه إحدى خدماتي الأساسية. أتولى إدارة البنية التحتية بالكامل، من حجز النطاق (Domain) وإعداد السيرفرات (Hosting) إلى ضبط إعدادات الأمان والبريد الإلكتروني، لتتفرغ أنت لإدارة أعمالك فقط."
      },
      en: {
        q: "I don't have experience with servers or hosting — can you handle that?",
        a: "Yes, that is one of my core services. I manage domain registration, cloud hosting, server provisioning, SSL/security hardening, and corporate email setup so you can focus on your business."
      },
      tr: {
        q: "Sunucu ve hosting konusunda deneyimim yok, bu konuda yardımcı oluyor musunuz?",
        a: "Evet, bu temel hizmetlerimden biridir. Alan adı (Domain) tescilinden bulut sunucu ve hosting kurulumuna, güvenlik sertifikalarından kurumsal e-posta yapılandırmasına kadar tüm altyapıyı sizin yerinize yönetiyorum."
      }
    },
    {
      ar: {
        q: "كم تبلغ تكلفة إنشاء موقع أو تطبيق؟",
        a: "لا يوجد سعر ثابت لجميع المشاريع، فالتكلفة تعتمد كلياً على حجم المتطلبات والميزات التقنية التي يحتاجها مشروعك. أدعوك لحجز استشارة مجانية لنناقش تفاصيل فكرتك، وسأقوم بعدها بتقديم عرض سعر دقيق ومفصل."
      },
      en: {
        q: "How much does a custom website or CRM system cost?",
        a: "Pricing depends on scope, integrations, and system complexity. Book a free consultation to walk through your requirements, and I will provide a clear, itemized proposal and timeline."
      },
      tr: {
        q: "Özel bir web sitesi veya CRM sisteminin maliyeti nedir?",
        a: "Tüm projeler için sabit bir fiyat yoktur; maliyet tamamen projenin kapsamına, entegrasyonlara ve teknik gereksinimlere bağlıdır. Ücretsiz danışmanlık görüşmesinde detayları netleştirip size özel fiyat teklifi ve takvim sunuyorum."
      }
    }
  ];

  // State
  let currentLang = localStorage.getItem("dc_lang") || "ar";
  let currentTheme = localStorage.getItem("dc_theme") || "dark";
  let currentFilter = "all";

  // DOM References
  const htmlEl = document.documentElement;
  const langButtons = document.querySelectorAll(".lang-opt");
  const themeToggle = document.getElementById("themeToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("navMenu");
  const projectsGrid = document.getElementById("projectsGrid");
  const faqList = document.getElementById("faqList");
  const backToTop = document.getElementById("backToTop");
  const toastEl = document.getElementById("toast");

  const modalEl = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("dc_theme", theme);
  }

  function applyLanguage(lang) {
    const safeLang = I18N[lang] ? lang : "ar";
    currentLang = safeLang;
    htmlEl.setAttribute("lang", safeLang);
    htmlEl.setAttribute("dir", safeLang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("dc_lang", safeLang);

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const dict = I18N[safeLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    renderProjects();
    renderFaqs();
  }

  function renderProjects() {
    const filtered =
      currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    const viewLabel = I18N[currentLang]["projects.viewDetails"];

    projectsGrid.innerHTML = filtered
      .map((proj) => {
        const copy = proj[currentLang];
        const stackTags = proj.stack.slice(0, 3).map((t) => `<span>${t}</span>`).join("");
        return `
          <article class="project-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="${copy.title}">
            <div class="project-thumb">
              <img src="${proj.image}" alt="${copy.title}" loading="lazy" />
            </div>
            <div class="project-body">
              <div class="project-top">
                <span class="project-badge font-mono">${proj.badge}</span>
              </div>
              <h3 class="project-title">${copy.title}</h3>
              <p class="project-desc">${copy.desc}</p>
              <div class="project-footer">
                <div class="project-stack font-mono">${stackTags}</div>
                <span class="project-more">${viewLabel} →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openProjectModal(projectId) {
    const proj = PROJECTS.find((p) => p.id === projectId);
    if (!proj) return;
    const copy = proj[currentLang];

    modalImage.src = proj.image;
    modalImage.alt = copy.title;
    modalCategory.textContent = proj.badge;
    modalTitle.textContent = copy.title;
    modalDesc.textContent = copy.desc;
    modalHighlights.innerHTML = copy.highlights.map((item) => `<li>${item}</li>`).join("");
    modalStack.innerHTML = proj.stack.map((tech) => `<span>${tech}</span>`).join("");

    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
  }

  function renderFaqs() {
    faqList.innerHTML = FAQS.map((item, idx) => {
      const copy = item[currentLang];
      const isOpen = idx === 0 ? "open" : "";
      return `
        <div class="faq-item ${isOpen}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${copy.q}</span>
            <svg class="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div class="faq-answer">
            <div class="faq-answer-inner">
              <p>${copy.a}</p>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Event Listeners
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.addEventListener("click", (e) => {
    if (e.target.matches(".nav-link")) {
      navMenu.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Hero terminal tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".code-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.getAttribute("data-pane") === target);
      });
    });
  });

  // Project filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  });

  // Project card clicks & keyboard activation
  projectsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openProjectModal(card.getAttribute("data-project-id"));
  });

  projectsGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".project-card");
      if (card) {
        e.preventDefault();
        openProjectModal(card.getAttribute("data-project-id"));
      }
    }
  });

  modalClose.addEventListener("click", closeProjectModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // FAQ accordion
  faqList.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-question");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const willOpen = !item.classList.contains("open");
    faqList.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  // Copy email buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[currentLang]["contact.copied"]);
      } catch {
        showToast(text);
      }
    });
  });

  // Scroll spy & Back to top
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      backToTop.classList.toggle("visible", y > 450);

      let activeId = "#home";
      for (const sec of sections) {
        if (sec.offsetTop - 130 <= y) {
          activeId = `#${sec.id}`;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === activeId);
      });
    },
    { passive: true }
  );

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Reveal on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Initialize
  applyTheme(currentTheme);
  applyLanguage(currentLang);
})();
