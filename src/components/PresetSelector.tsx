import React from 'react';
import { PRESET_ASSESSMENTS, PresetItem } from '../data/presets';
import { Sparkles, ArrowRight, BookMarked } from 'lucide-react';

interface PresetSelectorProps {
  onSelectPreset: (preset: PresetItem) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({ onSelectPreset }) => {
  return (
    <div className="bg-white border-2 border-slate-900 rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] mb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 pb-3 border-b-2 border-slate-900 gap-2">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 bg-amber-400 border-2 border-slate-900 rounded-xl flex items-center justify-center text-slate-950 font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <BookMarked className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wide">
              Template & Preset Praktis Guru SD
            </h3>
            <p className="text-xs text-slate-500 font-medium">1-Klik Auto Fill untuk Mempercepat Pembuatan</p>
          </div>
        </div>
        <span className="text-xs bg-indigo-100 text-indigo-900 border-2 border-slate-900 font-black px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
          4 Template Siap Pakai
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRESET_ASSESSMENTS.map((preset) => (
          <div
            key={preset.id}
            onClick={() => onSelectPreset(preset)}
            className="group relative bg-slate-50 hover:bg-amber-50/70 border-2 border-slate-900 rounded-2xl p-4 cursor-pointer transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 border border-slate-900 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                  {preset.badge}
                </span>
                <span className="text-xs font-bold text-indigo-900 bg-indigo-100 px-2 py-0.5 rounded-lg border border-indigo-200">
                  {preset.request.gradeLevel}
                </span>
              </div>
              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-900 transition-colors line-clamp-1 mb-1">
                {preset.title}
              </h4>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                {preset.description}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-black text-indigo-950 group-hover:translate-x-0.5 transition-transform">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-slate-900" />
                Gunakan Template
              </span>
              <div className="w-6 h-6 bg-slate-900 text-white rounded-lg flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
