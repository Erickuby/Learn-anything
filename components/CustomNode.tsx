import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import {
  Atom, Calculator, BookOpen, Users, Languages,
  Cpu, Palette, Briefcase, Heart, Wrench, Gamepad,
  Award, Circle, Sparkles
} from 'lucide-react';
import clsx from 'clsx';
import { Topic, Category } from '../types';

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

  return (
    <div
      className={clsx(
        "relative px-4 py-3 rounded-xl shadow-lg border transition-all duration-300 min-w-[150px] text-center backdrop-blur-md",
        selected
          ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(255,215,0,0.3)] scale-110 z-50"
          : "bg-surface border-white/10 hover:border-primary/50 hover:shadow-[0_0_15px_rgba(255,215,0,0.1)]"
      )}
    >
      {/* Handle for connections */}
      <Handle type="target" position={Position.Top} className="!bg-primary !w-3 !h-3 !-top-1.5" />
      <Handle type="source" position={Position.Bottom} className="!bg-primary !w-3 !h-3 !-bottom-1.5" />

      <div className="flex flex-col items-center gap-2">
        <div className={clsx(
          "p-2 rounded-lg transition-colors",
          selected ? "bg-primary text-black" : "bg-white/5 text-primary"
        )}>
          {data.icon ? <span className="text-lg">{data.icon}</span> : <Icon size={16} />}
        </div>

        <div>
          <div className={clsx(
            "font-bold text-sm",
            selected ? "text-primary" : "text-white"
          )}>
            {data.label}
          </div>
          {data.status && (
            <div className="text-[10px] uppercase tracking-wider text-textMuted mt-1">
              {data.status}
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar if active */}
      {data.progress !== undefined && (
        <div className="w-full h-1 bg-white/10 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${data.progress}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default memo(CustomNode);
