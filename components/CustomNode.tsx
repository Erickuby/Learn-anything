import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { 
  Atom, Calculator, BookOpen, Users, Languages, 
  Cpu, Palette, Briefcase, Heart, Wrench, Gamepad, 
  Award, Circle 
} from 'lucide-react';
import clsx from 'clsx';
import { Topic, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';

const icons: Record<Category, any> = {
  sciences: Atom,
  mathematics: Calculator,
  humanities: BookOpen,
  'social-sciences': Users,
  languages: Languages,
  technology: Cpu,
  creative: Palette,
  business: Briefcase,
  lifestyle: Heart,
  practical: Wrench,
  hobbies: Gamepad,
  professional: Award
};

const CustomNode = ({ data, selected }: NodeProps<Topic>) => {
  const Icon = icons[data.category] || Circle;
  
  // Tailwind map for colors - simplified for XML readability
  // We construct class names dynamically, but Tailwind needs full names to purge correctly.
  // Using a robust mapping instead.
  
  const getColorClasses = (cat: Category) => {
    switch (cat) {
        case 'sciences': return 'border-blue-500 text-blue-400 shadow-blue-500/30';
        case 'mathematics': return 'border-violet-500 text-violet-400 shadow-violet-500/30';
        case 'humanities': return 'border-amber-500 text-amber-400 shadow-amber-500/30';
        case 'social-sciences': return 'border-rose-500 text-rose-400 shadow-rose-500/30';
        case 'languages': return 'border-cyan-500 text-cyan-400 shadow-cyan-500/30';
        case 'technology': return 'border-emerald-500 text-emerald-400 shadow-emerald-500/30';
        case 'creative': return 'border-pink-500 text-pink-400 shadow-pink-500/30';
        case 'business': return 'border-orange-500 text-orange-400 shadow-orange-500/30';
        case 'lifestyle': return 'border-teal-500 text-teal-400 shadow-teal-500/30';
        case 'practical': return 'border-lime-500 text-lime-400 shadow-lime-500/30';
        case 'hobbies': return 'border-indigo-500 text-indigo-400 shadow-indigo-500/30';
        case 'professional': return 'border-slate-500 text-slate-400 shadow-slate-500/30';
        default: return 'border-slate-500 text-slate-400 shadow-slate-500/30';
    }
  };

  const colorClass = getColorClasses(data.category);

  return (
    <div
      className={clsx(
        "px-4 py-3 rounded-xl border-2 min-w-[180px] transition-all duration-300 backdrop-blur-md bg-slate-900/90",
        colorClass,
        selected ? "shadow-lg scale-110 border-opacity-100 z-10" : "border-opacity-40 shadow-sm opacity-90 hover:opacity-100 hover:scale-105"
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-slate-500 !w-2 !h-2" />
      
      <div className="flex items-center gap-3">
        <div className={clsx("p-2 rounded-lg bg-slate-800/50")}>
          <Icon size={18} />
        </div>
        <div>
          <h3 className="font-bold text-slate-100 text-sm leading-tight">{data.label}</h3>
          <p className="text-[10px] opacity-70 uppercase tracking-wider mt-0.5">{data.difficulty}</p>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-slate-500 !w-2 !h-2" />
    </div>
  );
};

export default memo(CustomNode);
