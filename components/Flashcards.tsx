import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, RefreshCw, Layers, Quote, Sparkles } from 'lucide-react';

interface Card {
  term: string;
  definition: string;
  category: string;
}

const CARDS: Card[] = [
  { term: 'نموذج العمل التجاري (BMC)', definition: 'أداة استراتيجية من صفحة واحدة لوصف كيف تخلق المنشأة قيمة ما، وكيف توصلها للعملاء، وكيف تستفيد منها مالياً.', category: 'التخطيط' },
  { term: 'عرض القيمة (Value Proposition)', definition: 'المزايا والفوائد التي يقدمها المشروع لحل مشكلة العميل أو تلبية احتياجه، وهو سبب اختيار العميل لك.', category: 'التخطيط' },
  { term: 'التحليل الرباعي (SWOT)', definition: 'أداة تحليل استراتيجي لتقييم نقاط القوة والضعف (داخلية) والفرص والتهديدات (خارجية).', category: 'تحليل السوق' },
  { term: 'تحليل PESTLE', definition: 'تحليل للعوامل الكلية الخارجية المؤثرة على المشروع: سياسية، اقتصادية، اجتماعية، تكنولوجية، قانونية، وبيئية.', category: 'تحليل السوق' },
  { term: 'الرؤية (Vision)', definition: 'صورة طموحة لما يريد المشروع أن يكون عليه في المستقبل البعيد (أين نريد أن نصل؟).', category: 'الهوية المؤسسية' },
  { term: 'الرسالة (Mission)', definition: 'توضيح لسبب وجود المشروع حالياً، ماذا يفعل، ولمن، وكيف يتميز (ماذا نفعل الآن؟).', category: 'الهوية المؤسسية' },
  { term: 'تجزئة السوق (Segmentation)', definition: 'تقسيم السوق الكلي إلى مجموعات أصغر من العملاء يشتركون في خصائص أو حاجات متشابهة.', category: 'التسويق' },
  { term: 'نقطة التعادل (Break-Even)', definition: 'المرحلة التي تتساوى فيها التكاليف الكلية مع الإيرادات الكلية، حيث لا ربح ولا خسارة.', category: 'المالية' },
  { term: 'الأصول (Assets)', definition: 'كل ما تملكه الشركة من موارد اقتصادية ذات قيمة مادية، وتنقسم إلى متداولة وثابتة.', category: 'المحاسبة' },
  { term: 'الخصوم (Liabilities)', definition: 'الالتزامات والديون المترتبة على الشركة تجاه الآخرين (مثل القروض والموردين).', category: 'المحاسبة' },
  { term: 'الإهلاك (Depreciation)', definition: 'التوزيع المنتظم لتكلفة الأصل الثابت على مدى عمره الإنتاجي المتوقع.', category: 'المحاسبة' },
  { term: 'التدفق النقدي (Cash Flow)', definition: 'حركة السيولة النقدية (الكاش) الداخلة والخارجة من المشروع خلال فترة زمنية.', category: 'المالية' },
  { term: 'المنشأة الفردية', definition: 'شكل قانوني يملك فيه المشروع شخص واحد، وتكون مسؤوليته عن الديون غير محدودة.', category: 'قانوني' },
  { term: 'شركة المساهمة', definition: 'شركة ينقسم رأس مالها إلى أسهم متساوية القيمة وقابلة للتداول، ومسؤولية المساهم محدودة بقيمة أسهمه.', category: 'قانوني' },
];

const Flashcards: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % CARDS.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);
    }, 150);
  };

  const currentCard = CARDS[currentIndex];

  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-black text-slate-800 mb-2">بطاقات الاستذكار الذكية</h3>
        <p className="text-slate-500">طريقة ممتعة وفعالة لمراجعة أهم مصطلحات المساق</p>
      </div>

      {/* Card Container with Flip Effect */}
      <div className="perspective-1000 h-80 w-full cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
        <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front Side */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-[2rem] shadow-xl border border-slate-100 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
               <span className="bg-indigo-50 text-indigo-600 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                 {currentCard.category}
               </span>
             </div>
             
             <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-200 animate-bounce-slow">
               <Layers size={32} />
             </div>
             
             <h4 className="text-2xl md:text-3xl font-black text-slate-800 leading-tight">
               {currentCard.term}
             </h4>
             
             <div className="mt-8 flex items-center gap-2 text-slate-400 font-bold text-sm">
                <RefreshCw size={14} className="animate-spin-slow" />
                اضغط للقلب وعرض التعريف
             </div>
          </div>

          {/* Back Side */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-[2rem] shadow-xl flex flex-col items-center justify-center p-8 text-center overflow-hidden">
             <div className="absolute top-6 right-6 opacity-20">
               <Quote size={80} className="text-white" />
             </div>
             
             <div className="relative z-10">
               <h5 className="text-indigo-300 font-bold text-sm uppercase mb-4 tracking-widest flex items-center justify-center gap-2">
                 <Sparkles size={16} />
                 التعريف العلمي
               </h5>
               <p className="text-white text-xl md:text-2xl font-bold leading-relaxed">
                 {currentCard.definition}
               </p>
             </div>

             <div className="mt-10 text-indigo-300/60 font-medium text-xs">
                اضغط للعودة إلى المصطلح
             </div>
          </div>

        </div>
      </div>

      {/* Navigation Controls */}
      <div className="mt-12 flex items-center justify-between gap-4">
        <button 
          onClick={(e) => { e.stopPropagation(); prevCard(); }}
          className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm group"
        >
          <ChevronRight size={24} />
        </button>

        <div className="flex flex-col items-center">
          <div className="flex gap-1.5 mb-2">
             {Array.from({ length: Math.min(CARDS.length, 10) }).map((_, i) => (
               <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${Math.floor(currentIndex / (CARDS.length/10)) === i ? 'w-8 bg-indigo-600' : 'w-1.5 bg-slate-200'}`} 
               />
             ))}
          </div>
          <span className="text-slate-400 font-mono text-sm font-bold">
            {currentIndex + 1} / {CARDS.length}
          </span>
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); nextCard(); }}
          className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm group"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .animate-spin-slow { animation: spin 4s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Flashcards;