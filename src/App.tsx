import { useState, useEffect } from 'react';
import { Globe, Mail, Phone, Github, Linkedin, ChevronDown, Code, Briefcase, GraduationCap, Award, Database, Wrench, Languages, ExternalLink } from 'lucide-react';

type Language = 'fr' | 'en' | 'ar';

interface Translations {
  [key: string]: {
    fr: string;
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  name: {
    fr: 'ZIED RJEB',
    en: 'ZIED RJEB',
    ar: 'زياد رجب'
  },
  title: {
    fr: 'Développeur Full Stack',
    en: 'Full Stack Developer',
    ar: 'مطور ويب متكامل'
  },
  about: {
    fr: 'À Propos',
    en: 'About',
    ar: 'نبذة عني'
  },
  skills: {
    fr: 'Compétences',
    en: 'Skills',
    ar: 'المهارات'
  },
  experience: {
    fr: 'Expérience',
    en: 'Experience',
    ar: 'الخبرة'
  },
  education: {
    fr: 'Formation',
    en: 'Education',
    ar: 'التعليم'
  },
  contact: {
    fr: 'Contact',
    en: 'Contact',
    ar: 'اتصل بي'
  },
  aboutText: {
    fr: "En tant que Développeur Full Stack passionné par les technologies web, je combine une expertise en développement d'applications modernes avec une expérience approfondie de Microsoft Power Platform et de l'automatisation RPA. Curieux et motivé, j'aime concevoir des solutions innovantes qui simplifient les processus métiers et apportent une réelle valeur ajoutée aux utilisateurs.",
    en: "As a Full Stack Developer passionate about web technologies, I combine expertise in modern application development with extensive experience in Microsoft Power Platform and RPA automation. Curious and motivated, I enjoy designing innovative solutions that simplify business processes and bring real value to users.",
    ar: "كمطور ويب متكامل شغوف بتقنيات الويب، أجمع بين الخبرة في تطوير التطبيقات الحديثة والخبرة الواسعة في منصة مايكروسوفت باور وأتمتة RPA. فضولي ومتحمس، أستمتع بتصميم حلول مبتكرة تبسط العمليات التجارية وتقدم قيمة حقيقية للمستخدمين."
  },
  languagesSpoken: {
    fr: 'Langues',
    en: 'Languages',
    ar: 'اللغات'
  },
  french: {
    fr: 'Français',
    en: 'French',
    ar: 'الفرنسية'
  },
  english: {
    fr: 'Anglais',
    en: 'English',
    ar: 'الإنجليزية'
  },
  arabic: {
    fr: 'Arabe',
    en: 'Arabic',
    ar: 'العربية'
  },
  frameworks: {
    fr: 'Frameworks',
    en: 'Frameworks',
    ar: 'الأطر البرمجية'
  },
  tools: {
    fr: 'Outils',
    en: 'Tools',
    ar: 'الأدوات'
  },
  databases: {
    fr: 'Bases de données',
    en: 'Databases',
    ar: 'قواعد البيانات'
  },
  automation: {
    fr: 'Automatisation',
    en: 'Automation',
    ar: 'الأتمتة'
  },
  others: {
    fr: 'Autres',
    en: 'Others',
    ar: 'أخرى'
  },
  projects: {
    fr: 'Projets',
    en: 'Projects',
    ar: 'المشاريع'
  },
  projectsSubtitle: {
    fr: 'Quelques réalisations récentes',
    en: 'Recent projects',
    ar: 'مشاريع حديثة'
  },
  visitSite: {
    fr: 'Visiter le site',
    en: 'Visit website',
    ar: 'زيارة الموقع'
  },
  downloadCV: {
    fr: 'Télécharger CV',
    en: 'Download CV',
    ar: 'تحميل السيرة الذاتية'
  }
};

function App() {
  const [currentLang, setCurrentLang] = useState<Language>('fr');
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const t = (key: string) => translations[key]?.[currentLang] || key;

  const isRTL = currentLang === 'ar';

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Language Switcher */}
      <div className="fixed top-6 right-6 z-50 flex gap-2 bg-white/10 backdrop-blur-md rounded-full p-2">
        {(['fr', 'en', 'ar'] as Language[]).map((lang) => (
          <button
            key={lang}
            onClick={() => setCurrentLang(lang)}
            className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
              currentLang === lang
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className={`max-w-4xl mx-auto text-center relative z-10 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="mb-8 inline-block">
            <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/50 animate-bounce">
              <Code size={64} className="text-white" />
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            {t('name')}
          </h1>

          <p className="text-2xl md:text-3xl mb-8 text-cyan-300 font-light">
            {t('title')}
          </p>

          <div className="flex gap-4 justify-center mb-8 flex-wrap">
            <a href="mailto:rjeb.zied2@gmail.com" className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full hover:bg-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105">
              <Mail size={20} />
              <span>rjeb.zied2@gmail.com</span>
            </a>
            <a href="tel:+33611228255" className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full hover:bg-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105">
              <Phone size={20} />
              <span>+33 6 11 22 82 55</span>
            </a>
          </div>

          <div className="flex gap-4 justify-center mb-12">
            <a href="https://www.linkedin.com/in/zied-rjeb-2b42311bb/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full hover:bg-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/50 hover:scale-105">
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>

          <ChevronDown size={40} className="mx-auto animate-bounce text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {t('about')}
          </h2>

          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">
            <p className="text-xl leading-relaxed text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
              {t('aboutText')}
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {t('skills')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Languages */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Code className="text-cyan-400" size={32} />
                <h3 className="text-2xl font-bold text-cyan-400">{t('languagesSpoken')}</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 px-4 py-2 rounded-lg">JavaScript, PHP, HTML, CSS, Laravel, SQL, jQuery</div>
              </div>
            </div>

            {/* Frameworks */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-blue-400" size={32} />
                <h3 className="text-2xl font-bold text-blue-400">{t('frameworks')}</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 px-4 py-2 rounded-lg">Vue.js, Laravel, Node.js, Express.js, Bootstrap</div>
              </div>
            </div>

            {/* Tools */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-md rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="text-purple-400" size={32} />
                <h3 className="text-2xl font-bold text-purple-400">{t('tools')}</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 px-4 py-2 rounded-lg">Git, GitHub, Docker, Linux, VS Code</div>
              </div>
            </div>

            {/* Databases */}
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-md rounded-2xl p-8 border border-green-500/20 hover:border-green-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20 hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Database className="text-green-400" size={32} />
                <h3 className="text-2xl font-bold text-green-400">{t('databases')}</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 px-4 py-2 rounded-lg">MySQL, PostgreSQL, MariaDB</div>
              </div>
            </div>

            {/* Automation */}
            <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-md rounded-2xl p-8 border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/20 hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="text-orange-400" size={32} />
                <h3 className="text-2xl font-bold text-orange-400">{t('automation')}</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 px-4 py-2 rounded-lg">Power Automate, Power Apps, Power BI, UiPath</div>
              </div>
            </div>

            {/* Others */}
            <div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 backdrop-blur-md rounded-2xl p-8 border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/20 hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-pink-400" size={32} />
                <h3 className="text-2xl font-bold text-pink-400">{t('others')}</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 px-4 py-2 rounded-lg">API Integration, RPA, Agile (Scrum)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-6 bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {t('experience')}
          </h2>

          <div className="space-y-8">
            {/* Kaora Partners */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-transparent backdrop-blur-md rounded-2xl p-8 border-l-4 border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-cyan-400">Kaora Partners</h3>
                <span className="text-gray-400">2021 - {currentLang === 'fr' ? "Aujourd'hui" : currentLang === 'en' ? 'Today' : 'الحاضر'}</span>
              </div>
              <p className="text-xl text-blue-300 mb-4">Full Stack Developer / RPA</p>
              <ul className="space-y-2 text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Conception et développement d'applications web sur mesure" : currentLang === 'en' ? 'Design and development of custom web applications' : 'تصميم وتطوير تطبيقات الويب المخصصة'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Automatisation des processus métiers via Power Platform et RPA" : currentLang === 'en' ? 'Automation of business processes via Power Platform and RPA' : 'أتمتة العمليات التجارية عبر Power Platform و RPA'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Déploiement et maintenance de Power Apps et Power Automate" : currentLang === 'en' ? 'Deployment and maintenance of Power Apps and Power Automate' : 'نشر وصيانة Power Apps و Power Automate'}</span>
                </li>
              </ul>
            </div>

            {/* Pertimm */}
            <div className="bg-gradient-to-r from-blue-500/10 to-transparent backdrop-blur-md rounded-2xl p-8 border-l-4 border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-blue-400">Pertimm</h3>
                <span className="text-gray-400">2021</span>
              </div>
              <p className="text-xl text-blue-300 mb-4">Full Stack Developer</p>
              <ul className="space-y-2 text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Mise en place d'une plateforme e-commerce pour grands comptes" : currentLang === 'en' ? 'Setting up an e-commerce platform for major accounts' : 'إنشاء منصة تجارة إلكترونية للحسابات الكبرى'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Intégration d'un moteur de recherche interne (Elasticsearch)" : currentLang === 'en' ? 'Integrating an internal search engine (Elasticsearch)' : 'دمج محرك بحث داخلي (Elasticsearch)'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Optimisation front-end et back-end" : currentLang === 'en' ? 'Front-end and back-end optimization' : 'تحسين الواجهة الأمامية والخلفية'}</span>
                </li>
              </ul>
            </div>

            {/* Lobna Info */}
            <div className="bg-gradient-to-r from-purple-500/10 to-transparent backdrop-blur-md rounded-2xl p-8 border-l-4 border-purple-500 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-purple-400">Lobna Info</h3>
                <span className="text-gray-400">2007 - 2019</span>
              </div>
              <p className="text-xl text-purple-300 mb-4">{currentLang === 'fr' ? 'Technicien IT' : currentLang === 'en' ? 'IT Technician' : 'فني تكنولوجيا المعلومات'}</p>
              <ul className="space-y-2 text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Installation et maintenance matérielle et logicielle" : currentLang === 'en' ? 'Hardware and software installation and maintenance' : 'تثبيت وصيانة الأجهزة والبرامج'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Diagnostic et résolution de problèmes techniques" : currentLang === 'en' ? 'Diagnosis and resolution of technical issues' : 'تشخيص وحل المشاكل التقنية'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>{currentLang === 'fr' ? "Support technique et formation des utilisateurs" : currentLang === 'en' ? 'Technical support and user training' : 'الدعم الفني وتدريب المستخدمين'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {t('education')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
              <GraduationCap className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">{currentLang === 'fr' ? 'Développeur Web et Mobile' : currentLang === 'en' ? 'Web and Mobile Developer' : 'مطور الويب والموبايل'}</h3>
              <p className="text-gray-400 mb-4">2020-2021</p>
              <p className="text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
                {currentLang === 'fr' ? "Formation professionnelle axée sur le développement d'applications web modernes" : currentLang === 'en' ? 'Professional training focused on developing modern web applications' : 'تدريب مهني يركز على تطوير تطبيقات الويب الحديثة'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
              <GraduationCap className="text-blue-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-blue-400 mb-2">{currentLang === 'fr' ? "Technicien en Automatisme et Informatique Industrielle" : currentLang === 'en' ? 'Automation and Industrial IT Technician' : 'فني الأتمتة وتكنولوجيا المعلومات الصناعية'}</h3>
              <p className="text-gray-400 mb-4">2015-2017</p>
              <p className="text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
                {currentLang === 'fr' ? "Formation axée sur les systèmes automatisés et l'informatique appliquée à l'industrie" : currentLang === 'en' ? 'Training focused on automated systems and information technology applied to industry' : 'تدريب يركز على الأنظمة الآلية وتكنولوجيا المعلومات التطبيقية في الصناعة'}
              </p>
            </div>

            <div className="md:col-span-2 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-md rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
              <GraduationCap className="text-purple-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-purple-400 mb-2">{currentLang === 'fr' ? "Licence en Informatique" : currentLang === 'en' ? "Bachelor's in Computer Science" : 'بكالوريوس في علوم الحاسوب'}</h3>
              <p className="text-gray-400 mb-4">2013</p>
              <p className="text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
                {currentLang === 'fr' ? "Formation de base en algorithmes, logique informatique et programmation" : currentLang === 'en' ? 'Basic training in algorithms, computer logic, and programming' : 'تدريب أساسي في الخوارزميات والمنطق الحاسوبي والبرمجة'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Spoken Languages Section */}
      <section className="py-20 px-6 bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {t('languagesSpoken')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
              <Languages className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">{t('french')}</h3>
              <div className="bg-white/5 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
              <Languages className="text-blue-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-blue-400 mb-4">{t('english')}</h3>
              <div className="bg-white/5 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-md rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
              <Languages className="text-purple-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-purple-400 mb-4">{t('arabic')}</h3>
              <div className="bg-white/5 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6 bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              {t('projects')}
            </h2>
            <p className="text-xl text-gray-400">
              {t('projectsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Maison Janah Project */}
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-md rounded-3xl overflow-hidden border border-green-500/20 hover:border-green-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/20 hover:-translate-y-1">
              <div className="p-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-green-400 mb-2">Maison Janah</h3>
                    <p className="text-sm text-green-300/70 font-semibold uppercase tracking-wider">Application web e-commerce</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Code size={24} className="text-white" />
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Site e-commerce développé pour une marque de création de bougies parfumées avec personnalisation complète, intégrant un design épuré, une navigation optimisée et des animations modernes pour une expérience utilisateur premium.
                </p>

                <div className="mb-8">
                  <h4 className="text-sm font-bold text-green-300 mb-3 uppercase tracking-wider">Points clés</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">•</span>
                      <span className="text-gray-400">Développement complet du front-end et back-end</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">•</span>
                      <span className="text-gray-400">Optimisation SEO et vitesse</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">•</span>
                      <span className="text-gray-400">Design moderne et responsive</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">•</span>
                      <span className="text-gray-400">Intégration paiement et gestion produits</span>
                    </li>
                  </ul>
                </div>

                <a href="https://maison-janah.fr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50 hover:scale-105">
                  <ExternalLink size={18} />
                  {t('visitSite')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {t('contact')}
          </h2>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-md rounded-3xl p-12 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">
            <div className="flex flex-col gap-4 items-center">
              <a href="mailto:rjeb.zied2@gmail.com" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full hover:bg-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-110 w-full md:w-auto justify-center">
                <Mail size={24} />
                <span className="text-lg">rjeb.zied2@gmail.com</span>
              </a>
              <a href="tel:+33611228255" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full hover:bg-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-110 w-full md:w-auto justify-center">
                <Phone size={24} />
                <span className="text-lg">+33 6 11 22 82 55</span>
              </a>
              <a href="https://www.linkedin.com/in/zied-rjeb-2b42311bb/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full hover:bg-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/50 hover:scale-110 w-full md:w-auto justify-center">
                <Linkedin size={24} />
                <span className="text-lg">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-black/40 backdrop-blur-md border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 {t('name')} - {t('title')}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
