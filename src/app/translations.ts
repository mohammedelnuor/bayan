// Translations for the website

export type Language = 'en' | 'ar';

type TranslationKeys = {
  navigation: {
    home: string;
    about: string;
    projects: string;
    contact: string;
    language: string;
  };
  header: {
    title: string;
    subtitle: string;
    button: string;
  };
  services: {
    title: string;
    subtitle: string;
    civilWorks: {
      title: string;
      items: string[];
    };
    generalContracting: {
      title: string;
      items: string[];
    };
    infrastructure: {
      title: string;
      items: string[];
    };
  };
  construction: {
    title: string;
    subtitle: string;
    civilWorks: {
      title: string;
      items: string[];
    };
    siteSurveying: {
      title: string;
      items: string[];
    };
    concreteExecution: {
      title: string;
      items: string[];
    };
    strengths: {
      title: string;
      items: string[];
    };
  };
  department: {
    surveyingWorks: {
      title: string;
      description: string;
    };
    concreteWorks: {
      title: string;
      description: string;
    };
  };
  footer: {
    company: {
      title: string;
      description: string;
    };
    products: {
      title: string;
      items: string[];
    };
    contact: {
      email: {
        title: string;
        address: string;
      };
      phone: {
        title: string;
        numbers: string[];
      };
    };
    navigation: {
      title: string;
      links: {
        text: string;
        url: string;
      }[];
    };
    copyright: string;
  };
  about: {
    mission: {
      title: string;
      description: string;
    };
    values: {
      title: string;
      subtitle: string;
      integrity: {
        title: string;
        description: string;
      };
      innovation: {
        title: string;
        description: string;
      };
      quality: {
        title: string;
        description: string;
      };
      sustainability: {
        title: string;
        description: string;
      };
      collaboration: {
        title: string;
        description: string;
      };
    };
    vision: {
      title: string;
      description: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      title: {
        main: string;
        highlight: string;
      };
      subtitle: string;
      fields: {
        name: {
          label: string;
          placeholder: string;
        };
        email: {
          label: string;
          placeholder: string;
        };
        message: {
          label: string;
          placeholder: string;
        };
      };
      buttons: {
        send: string;
        sending: string;
      };
      success: string;
      errors: {
        general: string;
        connection: string;
        suspicious: string;
      };
    };
  };
  projects: {
    title: string;
    items: {
      hoarding: {
        name: string;
        description: string;
      };
      hvac: {
        name: string;
        description: string;
      };
      infrastructure: {
        name: string;
        description: string;
      };
      financial: {
        name: string;
        description: string;
      };
      architectural: {
        name: string;
        description: string;
      };
    };
  };
};

type Translations = {
  [key in Language]: TranslationKeys;
};

export const translations: Translations = {
  en: {
    navigation: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      language: 'العربية', // Arabic language name in Arabic
    },
    header: {
      title: 'al-bayan construction general co. est.',
      subtitle: 'Your partner in construction, from foundation to finishing. We serve you with expertise and quality in executing all construction and finishing works, backed by a specialized team and complete equipment',
      button: 'Previous Projects',
    },
    services: {
      title: 'Our Services',
      subtitle: 'We blend engineering precision with architectural creativity to deliver projects that stand the test of time. From concept to completion, our team ensures quality, safety, and client satisfaction every step of the way.',
      civilWorks: {
        title: 'Civil & Architectural Works',
        items: [
          'Structural safety through regular inspection and maintenance.',
          'Renovation and modernization of facilities to meet contemporary standards.',
          'Risk assessment to ensure safety and stability.'
        ],
      },
      generalContracting: {
        title: 'General Contracting for Buildings',
        items: [
          'Project management from inception to delivery.',
          'Design and construction with a quality that combines functionality and aesthetics.',
          'Quality control in accordance with local and international standards.'
        ],
      },
      infrastructure: {
        title: 'Infrastructure Development',
        items: [
          'Construction of roads and bridges.',
          'Installation of essential utilities (water, electricity, telecommunications).',
          'Sanitary and stormwater drainage works.'
        ],
      },
    },
    construction: {
      title: 'Construction & Contracting Services',
      subtitle: 'At Construction & Contracting Services, we deliver comprehensive solutions that blend engineering precision, architectural creativity, and execution commitment. Our specialized team transforms your vision into reality — from initial planning to the final finishing touch — all while adhering to the highest global standards of quality.',
      civilWorks: {
        title: 'Civil & Architectural Works',
        items: [
          'Specialized surveying teams',
          'Professional designers',
          'Accurate review',
          'Quantity estimations',
          'GIS organization'
        ],
      },
      siteSurveying: {
        title: 'Site Surveying & Plan Execution',
        items: [
          'Plastering (inside/outside)',
          'High-quality painting',
          'Insulation',
          'Ceramic work',
          'Backfilling',
          'Electrical & plumbing'
        ],
      },
      concreteExecution: {
        title: 'Concrete Execution',
        items: [
          'Cladding, columns',
          'Foundation work'
        ],
      },
      strengths: {
        title: 'Our Distinguishing Strengths',
        items: [
          'Expertise – Integrated facility management',
          'Holistic Approach – Experienced team',
          'Client-Centric – Tailored solutions',
          'Innovation – Latest tech & methods',
          'Sustainability – Eco-friendly processes',
          'Timeliness – On-time, on-budget delivery'
        ],
      },
    },
    department: {
      surveyingWorks: {
        title: 'Surveying Works',
        description: 'At Al-Bayan, our surveying division is equipped with experienced professionals and cutting-edge technology to deliver precise land assessments. Whether it\'s boundary demarcation, topographic mapping, or site analysis, our team ensures accurate data collection that forms the foundation for successful engineering and construction projects.'
      },
      concreteWorks: {
        title: 'Concrete Works',
        description: 'At Al-Bayan, we specialize in high-quality concrete works that serve as the backbone of strong and durable construction. Our services include concrete casting, reinforcement installation, formwork, and surface finishing—all delivered with precision and care. Whether its residential buildings, commercial complexes, or infrastructure projects, our concrete expertise guarantees lasting performance. Using advanced techniques and industry-grade materials, our team ensures every concrete structure meets rigorous standards of safety and durability. We work closely with architects and engineers to deliver customized solutions that align with project requirements and design visions. At Al-Bayan, concrete is not just a material—it\'s a commitment to excellence from the ground up.'
      },
    },
    footer: {
      company: {
        title: 'Company Info',
        description: 'Construction, Surveying & General Contracting.'
      },
      products: {
        title: 'Products',
        items: ['Hoarding Works', 'HVAC Works', 'Infrastructure Projects', 'Financial Center', 'Architectural Works']
      },
      contact: {
        email: {
          title: 'Email',
          address: 'info@albayaninte.com'
        },
        phone: {
          title: 'Phone',
          numbers: ['+966 11 123 4567', '+966 11 765 4321']
        }
      },
      navigation: {
        title: 'Information',
        links: [
          { text: 'Home', url: '/' },
          { text: 'About', url: '/abuot' },
          { text: 'Projects', url: '/products' },
          { text: 'Contact', url: '/contact' }
        ]
      },
      copyright: '© 2025 Mohammed Alnour — Frontend Developer. All rights reserved.',
    },
    about: {
      mission: {
        title: 'Our Mission',
        description: 'We strive to provide world-class contracting services, committed to innovation, quality, and sustainability. Our goal is to exceed client expectations through advanced technologies, strong partnerships, and empowering our team to deliver landmark projects. We focus on economic growth, improving community well-being, and actively contributing to Saudi Arabia\'s Vision 2030.'
      },
      values: {
        title: 'Our Core Values',
        subtitle: 'Our guiding principles shape everything we do—from delivering excellence in our projects to building lasting partnerships. These five values reflect our commitment to integrity, innovation, and impact.',
        integrity: {
          title: 'Integrity',
          description: 'We uphold the highest standards of honesty and transparency in all our actions.'
        },
        innovation: {
          title: 'Innovation',
          description: 'We embrace creativity and seek new ways to improve our services and solutions.'
        },
        quality: {
          title: 'Quality',
          description: 'We are committed to delivering excellence in every project we undertake.'
        },
        sustainability: {
          title: 'Sustainability',
          description: 'We prioritize environmentally responsible practices for a better future.'
        },
        collaboration: {
          title: 'Collaboration',
          description: 'We believe in the power of teamwork and strong partnerships.'
        },
      },
      vision: {
        title: 'Our Vision',
        description: 'To lead the future of sustainable construction and set new standards for innovation and excellence. We aim to transform Saudi Arabia\'s infrastructure in line with Vision 2030, to create a smarter, greener, more prosperous future for all.'
      },
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Fill out the form below and we will respond to you as soon as possible',
      form: {
        title: {
          main: 'Get in',
          highlight: 'Touch'
        },
        subtitle: 'Fill out the form below and we will respond to you as soon as possible',
        fields: {
          name: {
            label: 'Full Name',
            placeholder: 'Enter your full name'
          },
          email: {
            label: 'Email Address',
            placeholder: 'Enter your email address'
          },
          message: {
            label: 'Message',
            placeholder: 'Write your message here...'
          }
        },
        buttons: {
          send: 'Send Message',
          sending: 'Sending...'
        },
        success: 'Message sent successfully! We will contact you soon.',
        errors: {
          general: 'An error occurred while sending the message. Please try again.',
          connection: 'Connection error. Please check your internet connection and try again.',
          suspicious: 'Suspicious activity detected. Please try again later.'
        }
      },
    },
    projects: {
      title: 'Our Projects',
      items: {
        hoarding: {
          name: 'Hoarding Works',
          description: 'Execution and design of site barricades (hoarding) with high quality, including.',
        },
        hvac: {
          name: 'HVAC works',
          description: 'Supplying, installing, and maintaining air conditioning systems to ensure a comfortable and safe environment',
        },
        infrastructure: {
          name: 'Infrastructure & Sanitation Projects',
          description: 'Building sustainable foundations and clean environments for thriving communities.',
        },
        financial: {
          name: 'Financial Center Project',
          description: 'King Abdullah Financial District: A global investment destination in the heart of Riyadh, blending cutting-edge architecture with smart infrastructure to drive Saudi economic growth',
        },
        architectural: {
          name: 'Architectural and Civil Works',
          description: 'Where architectural creativity meets civil excellence — shaping spaces with purpose and precision',
        },
      },
    },
  },
  ar: {
    navigation: {
      home: 'الرئيسية',
      about: 'من نحن',
      projects: 'المشاريع',
      contact: 'اتصل بنا',
      language: 'English', // English language name in English
    },
    header: {
      title: 'شركة البيان للإنشاءات العامة',
      subtitle: 'شريكك في البناء، من الأساس إلى التشطيب. نخدمك بخبرة وجودة في تنفيذ جميع أعمال البناء والتشطيب، مدعومين بفريق متخصص ومعدات كاملة',
      button: 'المشاريع السابقة',
    },
    services: {
      title: 'خدماتنا',
      subtitle: 'نمزج بين الدقة الهندسية والإبداع المعماري لتقديم مشاريع تصمد أمام اختبار الزمن. من المفهوم إلى الإنجاز، يضمن فريقنا الجودة والسلامة ورضا العملاء في كل خطوة على الطريق.',
      civilWorks: {
        title: 'الأعمال المدنية والمعمارية',
        items: [
          'السلامة الهيكلية من خلال الفحص والصيانة الدورية.',
          'تجديد وتحديث المرافق لتلبية المعايير المعاصرة.',
          'تقييم المخاطر لضمان السلامة والاستقرار.'
        ],
      },
      generalContracting: {
        title: 'المقاولات العامة للمباني',
        items: [
          'إدارة المشاريع من البداية إلى التسليم.',
          'التصميم والبناء بجودة تجمع بين الوظيفة والجمالية.',
          'مراقبة الجودة وفقًا للمعايير المحلية والدولية.'
        ],
      },
      infrastructure: {
        title: 'تطوير البنية التحتية',
        items: [
          'إنشاء الطرق والجسور.',
          'تركيب المرافق الأساسية (المياه، الكهرباء، الاتصالات).',
          'أعمال الصرف الصحي ومياه الأمطار.'
        ],
      },
    },
    construction: {
      title: 'خدمات البناء والمقاولات',
      subtitle: 'في خدمات البناء والمقاولات، نقدم حلولًا شاملة تمزج بين الدقة الهندسية والإبداع المعماري والالتزام بالتنفيذ. يقوم فريقنا المتخصص بتحويل رؤيتك إلى واقع - من التخطيط الأولي إلى اللمسة النهائية - مع الالتزام بأعلى المعايير العالمية للجودة.',
      civilWorks: {
        title: 'الأعمال المدنية والمعمارية',
        items: [
          'فرق مسح متخصصة',
          'مصممون محترفون',
          'مراجعة دقيقة',
          'تقديرات الكميات',
          'تنظيم نظم المعلومات الجغرافية'
        ],
      },
      siteSurveying: {
        title: 'مسح الموقع وتنفيذ الخطة',
        items: [
          'التجصيص (داخلي/خارجي)',
          'دهان عالي الجودة',
          'العزل',
          'أعمال السيراميك',
          'الردم',
          'الكهرباء والسباكة'
        ],
      },
      concreteExecution: {
        title: 'تنفيذ الخرسانة',
        items: [
          'التكسية، الأعمدة',
          'أعمال الأساسات'
        ],
      },
      strengths: {
        title: 'نقاط قوتنا المميزة',
        items: [
          'الخبرة - إدارة متكاملة للمرافق',
          'نهج شامل - فريق ذو خبرة',
          'التركيز على العميل - حلول مخصصة',
          'الابتكار - أحدث التقنيات والأساليب',
          'الاستدامة - عمليات صديقة للبيئة',
          'الالتزام بالمواعيد - التسليم في الوقت المحدد وضمن الميزانية'
        ],
      },
    },
    department: {
      surveyingWorks: {
        title: 'أعمال المساحة',
        description: 'في البيان، قسم المساحة لدينا مجهز بمهنيين ذوي خبرة وتكنولوجيا متطورة لتقديم تقييمات دقيقة للأراضي. سواء كان الأمر يتعلق بترسيم الحدود، أو رسم الخرائط الطبوغرافية، أو تحليل الموقع، يضمن فريقنا جمع بيانات دقيقة تشكل الأساس لمشاريع الهندسة والبناء الناجحة.'
      },
      concreteWorks: {
        title: 'أعمال الخرسانة',
        description: 'في البيان، نتخصص في أعمال الخرسانة عالية الجودة التي تعتبر العمود الفقري للبناء القوي والمتين. تشمل خدماتنا صب الخرسانة، وتركيب التسليح، والقوالب، وتشطيب الأسطح - كل ذلك يتم تقديمه بدقة وعناية. سواء كانت مباني سكنية، أو مجمعات تجارية، أو مشاريع بنية تحتية، فإن خبرتنا في الخرسانة تضمن أداءً دائمًا. باستخدام تقنيات متقدمة ومواد صناعية، يضمن فريقنا أن كل هيكل خرساني يلبي المعايير الصارمة للسلامة والمتانة. نعمل بشكل وثيق مع المهندسين المعماريين والمهندسين لتقديم حلول مخصصة تتماشى مع متطلبات المشروع ورؤى التصميم. في البيان، الخرسانة ليست مجرد مادة - إنها التزام بالتميز من الأساس.'
      },
    },
    footer: {
      company: {
        title: 'معلومات الشركة',
        description: 'البناء، المساحة والمقاولات العامة.'
      },
      products: {
        title: 'المنتجات',
        items: ['أعمال السياج', 'أعمال التكييف', 'مشاريع البنية التحتية', 'المركز المالي', 'الأعمال المعمارية']
      },
      contact: {
        email: {
          title: 'البريد الإلكتروني',
          address: 'info@albayaninte.com'
        },
        phone: {
          title: 'الهاتف',
          numbers: ['+966 11 123 4567', '+966 11 765 4321']
        }
      },
      navigation: {
        title: 'معلومات',
        links: [
          { text: 'الرئيسية', url: '/' },
          { text: 'من نحن', url: '/abuot' },
          { text: 'المشاريع', url: '/products' },
          { text: 'اتصل بنا', url: '/contact' }
        ]
      },
      copyright: '© 2025 محمد النور — مطور واجهة أمامية. جميع الحقوق محفوظة.',
    },
    about: {
      mission: {
        title: 'مهمتنا',
        description: 'نسعى جاهدين لتقديم خدمات مقاولات عالمية المستوى، ملتزمين بالابتكار والجودة والاستدامة. هدفنا هو تجاوز توقعات العملاء من خلال التقنيات المتقدمة والشراكات القوية وتمكين فريقنا من تنفيذ مشاريع بارزة. نركز على النمو الاقتصادي، وتحسين رفاهية المجتمع، والمساهمة بنشاط في رؤية المملكة العربية السعودية 2030.'
      },
      values: {
        title: 'قيمنا الأساسية',
        subtitle: 'مبادئنا التوجيهية تشكل كل ما نقوم به - من تقديم التميز في مشاريعنا إلى بناء شراكات دائمة. تعكس هذه القيم الخمس التزامنا بالنزاهة والابتكار والتأثير.',
        integrity: {
          title: 'النزاهة',
          description: 'نحن نلتزم بأعلى معايير الصدق والشفافية في جميع أعمالنا.'
        },
        innovation: {
          title: 'الابتكار',
          description: 'نحن نتبنى الإبداع ونسعى إلى طرق جديدة لتحسين خدماتنا وحلولنا.'
        },
        quality: {
          title: 'الجودة',
          description: 'نحن ملتزمون بتقديم التميز في كل مشروع نقوم به.'
        },
        sustainability: {
          title: 'الاستدامة',
          description: 'نحن نعطي الأولوية للممارسات المسؤولة بيئيًا من أجل مستقبل أفضل.'
        },
        collaboration: {
          title: 'التعاون',
          description: 'نحن نؤمن بقوة العمل الجماعي والشراكات القوية.'
        },
      },
      vision: {
        title: 'رؤيتنا',
        description: 'أن نقود مستقبل البناء المستدام ونضع معايير جديدة للابتكار والتميز. نهدف إلى تحويل البنية التحتية للمملكة العربية السعودية بما يتماشى مع رؤية 2030، لخلق مستقبل أكثر ذكاءً وأكثر خضرة وأكثر ازدهارًا للجميع.'
      },
    },
    contact: {
      title: 'اتصل بنا',
      subtitle: 'املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن',
      form: {
        title: {
          main: 'تواصل',
          highlight: 'معنا'
        },
        subtitle: 'املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن',
        fields: {
          name: {
            label: 'الاسم الكامل',
            placeholder: 'أدخل اسمك الكامل'
          },
          email: {
            label: 'البريد الإلكتروني',
            placeholder: 'أدخل بريدك الإلكتروني'
          },
          message: {
            label: 'الرسالة',
            placeholder: 'اكتب رسالتك هنا...'
          }
        },
        buttons: {
          send: 'إرسال الرسالة',
          sending: 'جاري الإرسال...'
        },
        success: 'تم إرسال الرسالة بنجاح! سنتواصل معك قريبًا.',
        errors: {
          general: 'حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.',
          connection: 'خطأ في الاتصال. يرجى التحقق من اتصال الإنترنت الخاص بك والمحاولة مرة أخرى.',
          suspicious: 'تم اكتشاف نشاط مشبوه. يرجى المحاولة مرة أخرى لاحقًا.'
        }
      },
    },
    projects: {
      title: 'مشاريعنا',
      items: {
        hoarding: {
          name: 'أعمال السياج',
          description: 'تنفيذ وتصميم حواجز الموقع (السياج) بجودة عالية، بما في ذلك.',
        },
        hvac: {
          name: 'أعمال التكييف',
          description: 'توريد وتركيب وصيانة أنظمة تكييف الهواء لضمان بيئة مريحة وآمنة',
        },
        infrastructure: {
          name: 'مشاريع البنية التحتية والصرف الصحي',
          description: 'بناء أسس مستدامة وبيئات نظيفة للمجتمعات المزدهرة.',
        },
        financial: {
          name: 'مشروع المركز المالي',
          description: 'مركز الملك عبدالله المالي: وجهة استثمارية عالمية في قلب الرياض، تمزج بين الهندسة المعمارية المتطورة والبنية التحتية الذكية لدفع النمو الاقتصادي السعودي',
        },
        architectural: {
          name: 'الأعمال المعمارية والمدنية',
          description: 'حيث يلتقي الإبداع المعماري بالتميز المدني - تشكيل المساحات بهدف ودقة',
        },
      },
    },
  },
};