import React, { useState } from 'react';
import { useProject } from '../ProjectContext';
import { Lightbulb, CheckCircle2, Edit3, Trash2 } from 'lucide-react';

const ProjectIdeaInput: React.FC = () => {
  const { project, setProject, isIdeaDefined, clearProject } = useProject();
  const [name, setName] = useState(project.projectName);
  const [description, setDescription] = useState(project.projectDescription);
  const [isEditing, setIsEditing] = useState(!isIdeaDefined);

  const handleSave = () => {
    if (name.trim() && description.trim()) {
      setProject({ projectName: name, projectDescription: description });
      setIsEditing(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleDelete = () => {
    if (window.confirm('هل أنت متأكد من حذف فكرة المشروع؟ سيؤدي ذلك إلى قفل النماذج التفاعلية.')) {
      clearProject();
      setName('');
      setDescription('');
      setIsEditing(true);
    }
  };

  return (
    <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border border-indigo-100 mb-10 relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-600/20">
            <Lightbulb size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">فكرة مشروعك الريادي</h2>
            <p className="text-slate-500 text-sm font-medium">حدد فكرتك أولاً لتتمكن من استخدام النماذج التفاعلية</p>
          </div>
        </div>

        {isEditing ? (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">اسم المشروع</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-900"
                placeholder="مثال: منصة تعليمية ذكية"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">وصف المشروع</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all h-32 resize-none font-bold text-slate-900"
                placeholder="اشرح فكرة مشروعك، من هم عملاؤك؟ وما هي المشكلة التي تحلها؟"
              />
            </div>
            <button
              onClick={handleSave}
              disabled={!name.trim() || !description.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50 disabled:shadow-none"
            >
              <CheckCircle2 size={20} />
              حفظ فكرة المشروع وتفعيل النماذج
            </button>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100 mb-6">
              <h3 className="text-lg font-black text-indigo-900 mb-2">{project.projectName}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{project.projectDescription}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleEdit}
                className="flex-1 bg-white border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 text-slate-600 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Edit3 size={18} />
                تعديل الفكرة
              </button>
              <button
                onClick={handleDelete}
                className="p-3 bg-red-50 text-red-500 hover:bg-red-100 rounded-xl transition-all"
                title="حذف الفكرة"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectIdeaInput;
