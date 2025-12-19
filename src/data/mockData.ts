export interface Service {
  id: number;
  title: {
    en: string;
    ru: string;
    uz: string;
  };
  description: {
    en: string;
    ru: string;
    uz: string;
  };
  icon: string;
}

export interface BlogPost {
  id: number;
  title: {
    en: string;
    ru: string;
    uz: string;
  };
  excerpt: {
    en: string;
    ru: string;
    uz: string;
  };
  date: string;
  author: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: {
      en: 'Web Development',
      ru: 'Веб-разработка',
      uz: 'Veb-dasturlash',
    },
    description: {
      en: 'Create modern, responsive websites tailored to your business needs.',
      ru: 'Создание современных, адаптивных веб-сайтов для вашего бизнеса.',
      uz: 'Biznesingiz uchun zamonaviy, moslashuvchan veb-saytlar yaratish.',
    },
    icon: 'FaCode',
  },
  {
    id: 2,
    title: {
      en: 'Mobile Applications',
      ru: 'Мобильные приложения',
      uz: 'Mobil ilovalar',
    },
    description: {
      en: 'Build powerful mobile apps for iOS and Android platforms.',
      ru: 'Разработка мощных мобильных приложений для iOS и Android.',
      uz: 'iOS va Android platformalari uchun kuchli mobil ilovalar yaratish.',
    },
    icon: 'FaMobileAlt',
  },
  {
    id: 3,
    title: {
      en: 'Cloud Solutions',
      ru: 'Облачные решения',
      uz: 'Bulut yechimlari',
    },
    description: {
      en: 'Scalable cloud infrastructure for your growing business.',
      ru: 'Масштабируемая облачная инфраструктура для вашего растущего бизнеса.',
      uz: 'O\'sib borayotgan biznesingiz uchun kengaytiriladigan bulut infratuzilmasi.',
    },
    icon: 'FaCloud',
  },
  {
    id: 4,
    title: {
      en: 'UI/UX Design',
      ru: 'UI/UX дизайн',
      uz: 'UI/UX dizayn',
    },
    description: {
      en: 'Beautiful and intuitive user interfaces that users love.',
      ru: 'Красивые и интуитивно понятные пользовательские интерфейсы.',
      uz: 'Foydalanuvchilar yoqtiradigan chiroyli va intuitiv interfeys.',
    },
    icon: 'FaPalette',
  },
  {
    id: 5,
    title: {
      en: 'Digital Marketing',
      ru: 'Цифровой маркетинг',
      uz: 'Raqamli marketing',
    },
    description: {
      en: 'Boost your online presence with effective digital marketing strategies.',
      ru: 'Увеличьте свое присутствие в интернете с помощью эффективного цифрового маркетинга.',
      uz: 'Samarali raqamli marketing strategiyalari bilan onlayn mavjudligingizni oshiring.',
    },
    icon: 'FaBullhorn',
  },
  {
    id: 6,
    title: {
      en: 'Consulting Services',
      ru: 'Консалтинговые услуги',
      uz: 'Konsalting xizmatlari',
    },
    description: {
      en: 'Expert advice to help you make informed business decisions.',
      ru: 'Экспертная консультация для принятия обоснованных бизнес-решений.',
      uz: 'Biznes qarorlarini qabul qilishda yordam beradigan mutaxassis maslahati.',
    },
    icon: 'FaLightbulb',
  },
];

const blogPostsData: BlogPost[] = [
  {
    id: 1,
    title: {
      en: 'The Future of Web Development',
      ru: 'Будущее веб-разработки',
      uz: 'Veb-dasturlashning kelajagi',
    },
    excerpt: {
      en: 'Explore the latest trends and technologies shaping the future of web development in 2024.',
      ru: 'Изучите последние тенденции и технологии, формирующие будущее веб-разработки в 2024 году.',
      uz: '2024 yilda veb-dasturlash kelajagini shakllantirayotgan so\'nggi tendentsiyalar va texnologiyalar.',
    },
    date: '2024-01-15',
    author: 'John Doe',
  },
  {
    id: 2,
    title: {
      en: 'Best Practices for Mobile App Development',
      ru: 'Лучшие практики разработки мобильных приложений',
      uz: 'Mobil ilovalarni ishlab chiqish bo\'yicha eng yaxshi amaliyotlar',
    },
    excerpt: {
      en: 'Learn essential tips and best practices for creating successful mobile applications.',
      ru: 'Узнайте важные советы и лучшие практики для создания успешных мобильных приложений.',
      uz: 'Muvaffaqiyatli mobil ilovalar yaratish uchun muhim maslahatlar va eng yaxshi amaliyotlar.',
    },
    date: '2024-01-10',
    author: 'Jane Smith',
  },
  {
    id: 3,
    title: {
      en: 'Cloud Computing Advantages',
      ru: 'Преимущества облачных вычислений',
      uz: 'Bulut hisoblash afzalliklari',
    },
    excerpt: {
      en: 'Discover why more businesses are moving to cloud-based solutions and the benefits they provide.',
      ru: 'Узнайте, почему все больше компаний переходят на облачные решения и какие преимущества они дают.',
      uz: 'Ko\'proq bizneslar bulut yechimlarga nima uchun o\'tayotganini va ular beradigan afzalliklarni bilib oling.',
    },
    date: '2024-01-05',
    author: 'Mike Johnson',
  },
  {
    id: 4,
    title: {
      en: 'UI/UX Design Trends 2024',
      ru: 'Тренды UI/UX дизайна 2024',
      uz: '2024 yilda UI/UX dizayn trendlari',
    },
    excerpt: {
      en: 'Stay ahead with the latest UI/UX design trends that will dominate this year.',
      ru: 'Будьте впереди с последними трендами UI/UX дизайна, которые будут доминировать в этом году.',
      uz: 'Bu yil hukmronlik qiladigan eng so\'nggi UI/UX dizayn tendentsiyalari bilan oldinda bo\'ling.',
    },
    date: '2024-01-01',
    author: 'Sarah Williams',
  },
];

export const fetchServices = (): Promise<Service[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(servicesData);
    }, 1000);
  });
};

export const fetchBlogPosts = (): Promise<BlogPost[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(blogPostsData);
    }, 800);
  });
};
