import { 
  Lightbulb, 
  Target, 
  Briefcase, 
  LayoutTemplate, 
  Search, 
  TrendingUp, 
  Settings, 
  Users, 
  DollarSign, 
  BookOpen, 
  PieChart, 
  ShieldAlert, 
  ListChecks, 
  Scale, 
  FileText, 
  Globe, 
  Award, 
  Calculator, 
  Zap, 
  Compass, 
  Layers, 
  Flag, 
  Star, 
  Package, 
  Handshake, 
  Truck, 
  Banknote, 
  Gift, 
  Swords, 
  Crosshair, 
  ShoppingBag, 
  Megaphone, 
  Smartphone, 
  Anchor, 
  Minimize2, 
  Building2, 
  History, 
  Landmark, 
  Gavel, 
  Factory, 
  Store, 
  UserCheck, 
  Building, 
  BriefcaseBusiness, 
  Eye, 
  Heart, 
  Quote, 
  Telescope, 
  Network, 
  BarChart4, 
  FileSpreadsheet, 
  TrendingDown, 
  ClipboardCheck,
  MapPin,
  Monitor,
  LogOut,
  BrainCircuit,
  PlayCircle
} from 'lucide-react';
import { Section } from './types';

export const COURSE_SECTIONS: Section[] = [
  {
    id: 'intro',
    title: 'مقدمة المساق',
    icon: BookOpen,
    blocks: [
      {
        type: 'text',
        title: 'بطاقة تعريف المساق',
        content: 'أهلاً بكم في مساق ريادة الأعمال 2. هذا المساق هو امتداد لمفاهيم الريادة الأساسية، حيث ننتقل من مرحلة "التفكير" إلى مرحلة "التخطيط والتنفيذ". يركز المساق على كيفية تحويل الأفكار الإبداعية إلى مشاريع حقيقية قابلة للتطبيق من خلال أدوات عملية مثل نموذج العمل التجاري (BMC) وخطة العمل التفصيلية.',
        highlight: true
      },
      {
        type: 'list',
        title: 'الأهداف التفصيلية للمساق',
        items: [
          'فهم عميق لعملية توليد الأفكار والتمييز بين الفكرة والفرصة.',
          'إتقان استخدام أداة نموذج العمل التجاري (Business Model Canvas) بجميع عناصرها التسعة.',
          'القدرة على إعداد خطة عمل (Business Plan) احترافية وشاملة.',
          'تحليل السوق والمنافسين باستخدام أدوات استراتيجية (SWOT, PESTLE).',
          'إعداد الخطط التشغيلية والتسويقية والمالية للمشروع الناشئ.',
          'تطوير مهارات العرض والتقديم (Pitching) أمام المستثمرين.'
        ]
      },
      {
        type: 'grid',
        title: 'مخرجات التعلم المتوقعة',
        gridItems: [
          { title: 'المعرفة والفهم', description: 'استيعاب مفاهيم الريادة المتقدمة واستراتيجيات دخول السوق.', icon: BookOpen },
          { title: 'المهارات الذهنية', description: 'القدرة على تحليل المشكلات وتحويلها لفرص استثمارية.', icon: Lightbulb },
          { title: 'المهارات العملية', description: 'بناء النماذج المالية وإعداد دراسات الجدوى المبسطة.', icon: Settings },
          { title: 'المهارات العامة', description: 'العمل الجماعي، القيادة، والتواصل الفعال.', icon: Users }
        ]
      }
    ]
  },
  {
    id: 'interactive_slides',
    title: 'العرض التفاعلي',
    icon: PlayCircle,
    blocks: [
      {
        type: 'interactive-slides'
      }
    ]
  },
  {
    id: 'flashcards_section',
    title: 'تعريفات ومصطلحات',
    icon: BrainCircuit,
    blocks: [
      {
        type: 'flashcards'
      }
    ]
  },
  {
    id: 'idea',
    title: 'توليد الأفكار والابتكار',
    icon: Lightbulb,
    blocks: [
      {
        type: 'text',
        title: 'من أين تبدأ فكرة المشروع؟',
        content: 'الفكرة هي اللبنة الأولى، لكنها لا تأتي من الفراغ. تبدأ فكرة المشروع الناجح دائماً من "ملاحظة" وجود خلل أو نقص أو فرصة للتحسين. البداية الحقيقية ليست "أريد أن أفتح مشروعاً"، بل "هناك مشكلة أريد حلها". المعادلة هي: (حاجة غير ملباة + حل مبتكر + قدرة على التنفيذ = بداية المشروع).',
        highlight: true
      },
      {
        type: 'text',
        title: 'مفهوم الإبداع',
        content: 'الإبداع هو ابتكار لأفكار جديدة ومميزة وقابلة للتطبيق، والتوصل إلى استعمالات غير مألوفة للأشياء، وإيجاد حلول ذكية ومبتكرة للمشكلات المختلفة. وتكمن أهميته في كونه عملية إنتاج وتجديد وخروج عن المعتاد، ويراه الكثيرون ضرورة من ضرورات الحياة.',
        highlight: false
      },
      {
        type: 'grid',
        title: 'أنواع الإبداع',
        gridItems: [
          { title: 'الإبداع الفردي', description: 'يعتمد على الخصائص الفطرية للإنسان كالذكاء والمواهب المختلفة.', icon: UserCheck },
          { title: 'الإبداع الجماعي', description: 'يقوم على التعاون لتطبيق الأفكار وتغيير الأشياء إلى الأفضل.', icon: Users }
        ]
      },
      {
        type: 'list',
        title: 'صفات الشخص المبدع',
        items: [
          'الطلاقة في التفكير والتصور واللغة والتعبير.',
          'رؤية الأشياء بمنظور مختلف عن الآخرين والقدرة على تحليلها.',
          'المرونة والقدرة على تغيير الحالة الذهنية بتغير الموقف والعوامل المحيطة.',
          'القدرة على الملاحظة وإدراك التفاصيل الدقيقة وإيجاد مواطن الضعف ومعالجتها.'
        ]
      }
    ]
  },
  {
    id: 'opportunity',
    title: 'اقتناص الفرص',
    icon: Target,
    blocks: [
      {
        type: 'text',
        title: 'ما هي الفرصة؟ (The Concept of Opportunity)',
        content: 'الفرصة هي "ظرف مناسب" ينشأ عنه حاجة لمنتج أو خدمة أو عمل تجاري جديد. الفرصة أكبر من مجرد فكرة؛ هي فكرة تم التحقق من وجود سوق لها، وقدرة شرائية تدعمها، وتوقيت يسمح بنموها. جوهر ريادة الأعمال هو القدرة على "التعرف" على هذه الفرص واغتنامها قبل الآخرين.',
        highlight: true
      },
      {
        type: 'grid',
        title: 'ثلاث طرق للتعرف على الفرص (Opportunity Recognition)',
        gridItems: [
          { title: '1. مراقبة الاتجاهات (Observing Trends)', description: 'دراسة كيفية تغير العالم من حولنا (اقتصادياً، اجتماعياً، تكنولوجياً). التغير يخلق مشاكل جديدة، والمشاكل تحتاج حلولاً.', icon: TrendingUp },
          { title: '2. حل المشكلات (Solving a Problem)', description: 'البحث عن نقاط الألم (Pain Points). عندما يشتكي الناس من صعوبة شيء ما، فهذه فرصة. مثال: أوبر حلت مشكلة صعوبة إيجاد تاكسي.', icon: ShieldAlert },
          { title: '3. إيجاد الفجوات (Finding Gaps)', description: 'التركيز على الأسواق التي لا تخدمها الشركات الكبيرة بشكل كافٍ (Niche Markets). منتجات موجودة لكنها لا تخدم فئة معينة.', icon: Target }
        ]
      }
    ]
  },
  {
    id: 'plan',
    title: 'خطة العمل التفصيلية',
    icon: Briefcase,
    blocks: [
      {
        type: 'text',
        title: 'مفهوم وأهمية خطة العمل',
        content: 'خطة العمل (Business Plan) هي وثيقة مكتوبة بأسلوب منهجي توضح تفاصيل المشروع المقترح. هي بمثابة "خارطة طريق" تحدد الاتجاه، وتساعد في اكتشاف المشاكل قبل حدوثها، وهي الأداة الأساسية لجذب التمويل.',
        highlight: false
      },
      {
        type: 'business-plan-tips'
      },
      {
        type: 'grid',
        title: 'أقسام خطة العمل الرئيسية',
        gridItems: [
          { title: 'وصف المشروع', description: 'تحديد طبيعة العمل، الرؤية، والرسالة.', icon: FileText },
          { title: 'خطة التسويق', description: 'كيفية الوصول للعملاء وتحقيق المبيعات.', icon: TrendingUp },
          { title: 'الخطة الإدارية', description: 'الهيكل التنظيمي وفريق العمل.', icon: Users },
          { title: 'الخطة المالية', description: 'التوقعات المالية ومصادر التمويل.', icon: DollarSign }
        ]
      },
      {
        type: 'interactive-business-plan'
      }
    ]
  },
  {
    id: 'company_desc',
    title: 'وصف الشركة والأشكال القانونية',
    icon: Building2,
    blocks: [
      {
        type: 'text',
        title: 'ما هو وصف الشركة؟ (Company Description)',
        content: 'يعتبر وصف الشركة من أهم أجزاء خطة العمل، حيث يقدم صورة شاملة عن هوية المشروع وماهيته. لا يكتفي بذكر الاسم فقط، بل يغوص في التاريخ، الوضع الحالي، والخطط المستقبلية.',
        highlight: true
      },
      {
        type: 'grid',
        title: 'العناصر الخمسة لوصف الشركة الناجح',
        gridItems: [
          { title: '1. الملكية والوضع القانوني', description: 'من يمتلك الشركة؟ وما هو شكلها القانوني (فردية، مساهمة، محدودة)؟ وهل هناك شركاء؟', icon: Gavel },
          { title: '2. تاريخ الشركة وتطورها', description: 'متى تأسست؟ كيف بدأت الفكرة؟ ما هي المراحل التي مرت بها حتى الآن؟ (Storytelling).', icon: History },
          { title: '3. الرؤية والرسالة', description: 'الرسالة: ماذا نفعل الآن؟ الرؤية: أين نريد أن نكون في المستقبل؟ الأهداف: خطوات قابلة للقياس.', icon: Target },
          { title: '4. المنتجات والخدمات (باختصار)', description: 'وصف سريع لما تقدمه الشركة من حلول، وما الذي يجعلها فريدة عن غيرها.', icon: Gift },
          { title: '5. الوضع المالي والتمويل', description: 'كيف يتم تمويل الشركة حالياً؟ هل هو تمويل ذاتي أم قروض؟ وما هي الخطط المالية المستقبلية؟', icon: Banknote }
        ]
      }
    ]
  },
  {
    id: 'vision_mission',
    title: 'الرؤية والرسالة والقيم',
    icon: Compass,
    blocks: [
      {
        type: 'text',
        title: 'الهوية المؤسسية (DNA المشروع)',
        content: 'تعتبر الرؤية والرسالة والقيم حجر الأساس لأي مشروع ناجح. هي ليست مجرد كلمات وشعارات، بل هي "البوصلة" التي توجه قرارات الشركة، وتلهم الموظفين، وتبني الثقة مع العملاء.',
        highlight: true
      },
      {
        type: 'interactive-mission-vision'
      }
    ]
  },
  {
    id: 'bmc',
    title: 'نموذج العمل (BMC)',
    icon: LayoutTemplate,
    blocks: [
      {
        type: 'text',
        title: 'مخطط نموذج العمل التجاري (Business Model Canvas)',
        content: 'أداة استراتيجية من صفحة واحدة تسمح بتصور وتصميم واختبار نموذج عمل المشروع. يتكون من 9 أحجار بناء تغطي المناطق الرئيسية للعمل: العملاء، العرض، البنية التحتية، والجدوى المالية.'
      },
      {
        type: 'interactive-bmc'
      }
    ]
  },
  {
    id: 'market',
    title: 'تحليل السوق والمنافسة',
    icon: Search,
    blocks: [
      {
        type: 'text',
        title: 'التحليل الرباعي (SWOT Analysis)',
        content: 'أداة تحليل استراتيجي تستخدم لتقييم موقف المشروع التنافسي من خلال النظر في العوامل الداخلية (نقاط القوة والضعف) والعوامل الخارجية (الفرص والتهديدات).',
        highlight: true
      },
      {
        type: 'interactive-swot'
      },
      {
        type: 'text',
        title: 'تحليل البيئة الخارجية (PESTLE Analysis)',
        content: 'تحليل للعوامل الخارجية الكلية (Macro-Environmental) التي لا يمكنك التحكم فيها ولكن يجب عليك التكيف معها.',
        highlight: false
      },
      {
        type: 'interactive-pestle'
      }
    ]
  },
  {
    id: 'marketing',
    title: 'الخطة التسويقية',
    icon: TrendingUp,
    blocks: [
      {
        type: 'text',
        title: 'الخطة التسويقية الاستراتيجية',
        content: 'التسويق هو روح المشروع. لا يكفي أن تمتلك منتجاً رائعاً إذا لم يعرف الناس عنه. الخطة التسويقية هي الوثيقة التي تحدد كيفية الوصول لعملائك وإقناعهم بالشراء.',
        highlight: true
      },
      {
        type: 'interactive-marketing-plan'
      }
    ]
  },
  {
    id: 'operations_plan',
    title: 'الخطة التشغيلية (العمليات)',
    icon: Settings,
    blocks: [
      {
        type: 'text',
        title: 'ما هي الخطة التشغيلية؟',
        content: 'الخطة التشغيلية توضح "كيف" سيعمل المشروع يوماً بعد يوم. هي الجسر بين الاستراتيجية والتنفيذ الفعلي، وتغطي كل ما يتعلق بالإنتاج، الموقع، التكنولوجيا، وضمان الجودة.',
        highlight: true
      },
      {
        type: 'interactive-operations'
      }
    ]
  },
  {
    id: 'management',
    title: 'الخطة الإدارية',
    icon: Users,
    blocks: [
      {
        type: 'text',
        title: 'الهيكل التنظيمي والفريق',
        content: 'نجاح أي مشروع يعتمد بنسبة كبيرة على الفريق الذي يديره. الخطة الإدارية تحدد الأدوار والمسؤوليات، وتضمن وجود الأشخاص المناسبين في المكان المناسب.',
        highlight: true
      },
      {
        type: 'interactive-management'
      }
    ]
  },
  {
    id: 'financial',
    title: 'الخطة المالية',
    icon: DollarSign,
    blocks: [
      {
        type: 'text',
        title: 'مقدمة في المالية لرواد الأعمال',
        content: 'الخطة المالية تترجم كل خططك السابقة إلى أرقام. هي لغة الأعمال التي يفهمها المستثمرون.'
      },
      {
        type: 'interactive-financial-statements'
      },
      {
        type: 'interactive-break-even'
      }
    ]
  },
  {
    id: 'accounting_details',
    title: 'تفاصيل الحسابات المالية',
    icon: Calculator,
    blocks: [
      {
        type: 'interactive-account-types'
      }
    ]
  },
  {
    id: 'ledger',
    title: 'دفتر الأستاذ',
    icon: BookOpen,
    blocks: [
      {
        type: 'interactive-ledger'
      },
      {
        type: 'interactive-cash-flow'
      }
    ]
  },
  {
    id: 'sales_plan',
    title: 'خطة المبيعات والأرباح',
    icon: BarChart4,
    blocks: [
      {
        type: 'interactive-sales-plan'
      }
    ]
  },
  {
    id: 'income_statement',
    title: 'قائمة الدخل',
    icon: FileSpreadsheet,
    blocks: [
      {
        type: 'interactive-income-statement'
      }
    ]
  },
  {
    id: 'depreciation_calculator',
    title: 'احتساب الإهلاك',
    icon: TrendingDown,
    blocks: [
      {
        type: 'interactive-depreciation'
      }
    ]
  },
  {
    id: 'exam',
    title: 'الامتحان التجريبي',
    icon: ClipboardCheck,
    blocks: [
      {
        type: 'interactive-exam'
      }
    ]
  }
];