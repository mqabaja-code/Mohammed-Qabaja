import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  PlayCircle, 
  ArrowRight,
  Sparkles,
  Trophy,
  Layout
} from 'lucide-react';
import { TOPICS, Topic, Slide } from './slidesData';

const InteractiveSlides: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const [completedTopic, setCompletedTopic] = useState(false);

  const slide = selectedTopic?.slides[currentSlideIdx];

  const handleOptionSelect = (index: number) => {
    if (isCorrect) return;
    setSelectedOption(index);
    const correct = index === slide?.question.correctIndex;
    setIsCorrect(correct);
  };

  const nextSlide = () => {
    if (!selectedTopic) return;
    if (currentSlideIdx < selectedTopic.slides.length - 1) {
      setCurrentSlideIdx(currentSlideIdx + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowQuestion(false);
    } else {
      setCompletedTopic(true);
    }
  };

  const resetTopic = () => {
    setSelectedTopic(null);
    setCurrentSlideIdx(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setShowQuestion(false);
    setCompletedTopic(false);
  };

  if (!selectedTopic) {
    return (
      <div className="max-w-5xl mx-auto space-y-10 py-10">
        <div className="text-center space-y-4">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-2"
          >
            <Sparkles size={16} />
            تعلم تفاعلي حديث
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">اختر موضوعاً للتعمق فيه 🎓</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            كل موضوع يحتوي على 15 سلايد تعليمية مركزة مع أسئلة تفاعلية لضمان إتقانك للمفاهيم الريادية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TOPICS.map((topic, idx) => (
            <motion.button
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedTopic(topic)}
              className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 text-right flex flex-col gap-6 group transition-all hover:border-indigo-200 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-40 group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className={`w-20 h-20 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-inner relative z-10`}>
                <topic.icon size={40} />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{topic.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{topic.description}</p>
              </div>
              
              <div className="mt-auto pt-4 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-sm">
                  ابدأ الرحلة التعليمية
                  <ArrowRight size={18} className="rotate-180 group-hover:-translate-x-2 transition-transform" />
                </div>
                <div className="text-xs font-bold text-slate-300">15 سلايد</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  if (completedTopic) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[4rem] p-16 shadow-2xl border border-slate-100 text-center space-y-10 max-w-3xl mx-auto relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-green-400"></div>
        
        <div className="w-40 h-40 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce shadow-inner">
          <Trophy size={80} />
        </div>
        
        <div className="space-y-6">
          <h2 className="text-5xl font-black text-slate-900 leading-tight">إنجاز رائع! 🎉</h2>
          <p className="text-slate-600 text-2xl leading-relaxed max-w-md mx-auto">
            لقد أتممت كافة السلايدات الـ 15 في موضوع <span className="font-black text-indigo-600">"{selectedTopic.title}"</span> بنجاح باهر.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <button 
            onClick={resetTopic}
            className="bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black hover:bg-slate-800 transition-all shadow-2xl flex items-center justify-center gap-3"
          >
            العودة للمواضيع
            <Layout size={20} />
          </button>
          <button 
            onClick={() => {
              setCurrentSlideIdx(0);
              setCompletedTopic(false);
              setSelectedOption(null);
              setIsCorrect(null);
              setShowQuestion(false);
            }}
            className="bg-slate-100 text-slate-600 px-12 py-5 rounded-[2rem] font-black hover:bg-slate-200 transition-all flex items-center justify-center gap-3"
          >
            إعادة هذا الموضوع
            <PlayCircle size={20} />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-6">
      {/* Header Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-6">
        <button 
          onClick={resetTopic}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-all font-black group"
        >
          <div className="p-2 rounded-full bg-slate-100 group-hover:bg-slate-200 transition-colors">
            <ChevronRight size={20} />
          </div>
          العودة للمواضيع
        </button>
        
        <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
          <div className={`w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center`}>
            <selectedTopic.icon size={24} />
          </div>
          <span className="font-black text-slate-800 text-lg">{selectedTopic.title}</span>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="text-sm font-black text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
            سلايد {currentSlideIdx + 1} من 15
          </div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="relative min-h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedTopic.id}-${currentSlideIdx}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, type: "spring", damping: 25 }}
            className="bg-white rounded-[3.5rem] p-10 md:p-16 shadow-2xl border border-slate-100 h-full flex flex-col relative overflow-hidden"
          >
            {/* Background Decoration */}
            <div className={`absolute top-0 right-0 w-80 h-80 bg-indigo-50 rounded-full -mr-40 -mt-40 opacity-30 blur-3xl`}></div>
            <div className={`absolute bottom-0 left-0 w-64 h-64 bg-violet-50 rounded-full -ml-32 -mb-32 opacity-30 blur-3xl`}></div>

            {!showQuestion ? (
              <div className="space-y-10 flex-1 flex flex-col justify-center relative z-10">
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-7xl mb-6"
                >
                  {slide?.emoji}
                </motion.div>
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
                  {slide?.title}
                </h2>
                <p className="text-2xl md:text-3xl text-slate-600 leading-relaxed font-medium max-w-4xl">
                  {slide?.content}
                </p>
                <div className="pt-12">
                  <button 
                    onClick={() => setShowQuestion(true)}
                    className="group flex items-center gap-4 bg-indigo-600 text-white px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 hover:scale-105 active:scale-95"
                  >
                    اختبر فهمك لهذا السلايد
                    <Sparkles className="group-hover:rotate-12 transition-transform" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-10 flex-1 flex flex-col justify-center relative z-10">
                <div className="flex items-center gap-4 text-indigo-600">
                  <div className="p-3 bg-indigo-50 rounded-2xl">
                    <HelpCircle size={32} />
                  </div>
                  <span className="font-black uppercase tracking-[0.2em] text-sm">تحدي بوب التفاعلي</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900 leading-snug">
                  {slide?.question.text}
                </h3>
                <div className="grid gap-5">
                  {slide?.question.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={isCorrect === true}
                      className={`
                        w-full p-7 rounded-[2.5rem] text-right transition-all border-2 flex items-center justify-between group
                        ${selectedOption === idx 
                          ? (isCorrect ? 'border-green-500 bg-green-50 text-green-700 shadow-lg shadow-green-100' : 'border-red-500 bg-red-50 text-red-700 shadow-lg shadow-red-100')
                          : 'border-slate-100 bg-slate-50 hover:border-indigo-300 hover:bg-white text-slate-700 hover:shadow-xl hover:shadow-indigo-500/5'
                        }
                      `}
                    >
                      <span className="text-xl font-black">{option}</span>
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center transition-all
                        ${selectedOption === idx 
                          ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white')
                          : 'bg-slate-200 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                        }
                      `}>
                        {selectedOption === idx ? (
                          isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-current"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="min-h-[80px] flex items-center justify-between">
                  {isCorrect === true ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full flex justify-end"
                    >
                      <button 
                        onClick={nextSlide}
                        className="flex items-center gap-4 bg-slate-900 text-white px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-slate-800 transition-all shadow-2xl hover:scale-105 active:scale-95"
                      >
                        {currentSlideIdx === selectedTopic.slides.length - 1 ? 'إكمال الموضوع والاحتفال' : 'السلايد التالي'}
                        <ChevronLeft size={24} />
                      </button>
                    </motion.div>
                  ) : isCorrect === false ? (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 text-red-600 font-black text-lg bg-red-50 px-6 py-3 rounded-full"
                    >
                      <XCircle size={24} />
                      إجابة غير دقيقة، حاول مرة أخرى!
                    </motion.div>
                  ) : null}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-center gap-2 px-10">
        {selectedTopic.slides.map((_, idx) => (
          <div 
            key={idx}
            className={`h-2.5 rounded-full transition-all duration-700 ${
              idx === currentSlideIdx 
                ? 'w-16 bg-indigo-600 shadow-lg shadow-indigo-200' 
                : idx < currentSlideIdx 
                  ? 'w-4 bg-green-500' 
                  : 'w-4 bg-slate-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default InteractiveSlides;
