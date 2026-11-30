'use client';

import React from 'react';
import { ShieldCheck, Info, CheckCircle2 } from 'lucide-react';

interface ExerciseVisualGuideProps {
  exerciseId: string;
  exerciseName?: string;
  activePhase?: 'HOLD' | 'REST' | 'PREPARE' | 'IDLE';
}

export default function ExerciseVisualGuide({
  exerciseId,
  exerciseName,
  activePhase = 'IDLE',
}: ExerciseVisualGuideProps) {
  const isHold = activePhase === 'HOLD';

  const renderVisualIllustration = () => {
    switch (exerciseId) {
      case 'ex-ankle-pumps':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Bed line */}
            <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" strokeWidth="3" strokeDasharray="4 4" />
            {/* Pillow under ankle */}
            <ellipse cx="230" cy="122" rx="22" ry="10" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            {/* Leg & Thigh */}
            <path d="M 50 115 Q 120 112 180 115 T 230 116" fill="none" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Foot (animated flex / point) */}
            <g className={isHold ? 'animate-bounce' : ''}>
              <path d="M 230 116 L 255 90 L 268 95" fill="none" stroke="#34D399" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              {/* Motion arrows */}
              <path d="M 260 80 Q 275 95 265 110" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
              <polyline points="262,76 260,82 266,84" fill="none" stroke="#38BDF8" strokeWidth="2" />
            </g>
            {/* Muscle highlight (Calf) */}
            <ellipse cx="170" cy="120" rx="25" ry="6" fill={isHold ? 'rgba(52, 211, 153, 0.4)' : 'rgba(56, 189, 248, 0.2)'} className={isHold ? 'animate-pulse' : ''} />
            <text x="170" y="146" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="500">
              Cơ bắp chuối (Gập duỗi liên tục)
            </text>
          </svg>
        );

      case 'ex-quad-sets':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Bed */}
            <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" strokeWidth="3" />
            {/* Rolled towel under knee */}
            <circle cx="160" cy="122" r="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            <text x="160" y="145" textAnchor="middle" fill="#64748B" fontSize="9">Cuộn khăn nhỏ</text>
            {/* Leg lying flat */}
            <path d="M 40 100 L 90 115 L 160 114 L 260 126" fill="none" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Quadriceps glowing highlight */}
            <path
              d="M 90 110 Q 125 95 155 110"
              fill="none"
              stroke={isHold ? '#34D399' : '#10B981'}
              strokeWidth={isHold ? 12 : 7}
              strokeLinecap="round"
              className={isHold ? 'animate-pulse' : ''}
            />
            {/* Force vector pushing down */}
            {isHold && (
              <g className="animate-pulse">
                <line x1="160" y1="90" x2="160" y2="110" stroke="#F59E0B" strokeWidth="3" markerEnd="url(#arrow)" />
                <polygon points="160,114 156,104 164,104" fill="#F59E0B" />
                <text x="160" y="82" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="bold">Ấn gối xuống</text>
              </g>
            )}
            <text x="120" y="85" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="bold">Gồng cơ tứ đầu</text>
          </svg>
        );

      case 'ex-heel-props':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Bed */}
            <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" strokeWidth="3" />
            {/* High prop under heel */}
            <rect x="230" y="95" width="35" height="35" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            {/* Extended knee sagging down */}
            <path d="M 40 110 L 150 118 L 245 95" fill="none" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Knee target: 0 degree full extension */}
            <circle cx="150" cy="118" r="6" fill="#34D399" />
            {/* Downward Gravity arrow */}
            <line x1="150" y1="80" x2="150" y2="108" stroke="#34D399" strokeWidth="2.5" />
            <polygon points="150,112 146,102 154,102" fill="#34D399" />
            <text x="150" y="74" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold">Mục tiêu: Duỗi thẳng 0°</text>
            <text x="247" y="85" textAnchor="middle" fill="#94A3B8" fontSize="9">Kê cao gót</text>
          </svg>
        );

      case 'ex-heel-slides':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Bed */}
            <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" strokeWidth="3" />
            {/* Torso */}
            <line x1="40" y1="110" x2="90" y2="128" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
            {/* Bent knee slide */}
            <path d="M 90 128 L 155 70 L 210 128" fill="none" stroke="#34D399" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Flexion Angle Arc */}
            <path d="M 175 88 A 25 25 0 0 1 185 108" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="2 2" />
            <text x="205" y="96" fill="#FBBF24" fontSize="11" fontWeight="bold">Góc ≤ 90°</text>
            {/* Slide motion arrow */}
            <line x1="250" y1="120" x2="220" y2="120" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="216,120 224,116 224,124" fill="#38BDF8" />
            <text x="245" y="112" textAnchor="middle" fill="#38BDF8" fontSize="9">Trượt gót về mông</text>
          </svg>
        );

      case 'ex-slr':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Bed */}
            <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" strokeWidth="3" />
            {/* Torso lying down */}
            <line x1="30" y1="125" x2="80" y2="128" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
            {/* Straight leg raised 30 degrees */}
            <line x1="80" y1="128" x2="240" y2="60" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            {/* Lock knee marker */}
            <circle cx="160" cy="94" r="5" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
            {/* Quad active glow */}
            <line x1="105" y1="116" x2="155" y2="95" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" className={isHold ? 'animate-pulse' : ''} />
            {/* Elevation indicator */}
            <line x1="250" y1="128" x2="250" y2="65" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="260" y="98" fill="#38BDF8" fontSize="10">30–45 cm</text>
            <text x="160" y="50" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold">Khóa thẳng gối 0° khi nâng</text>
          </svg>
        );

      case 'ex-seated-flexion':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Bed / Chair edge */}
            <polyline points="30,105 130,105 130,150" fill="none" stroke="#475569" strokeWidth="4" />
            {/* Thigh on bed */}
            <line x1="60" y1="100" x2="135" y2="100" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Lower leg dangling down naturally */}
            <line x1="135" y1="100" x2="135" y2="145" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            {/* Gravity swing arc */}
            <path d="M 135 125 A 20 20 0 0 1 150 135" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="2 2" />
            <text x="180" y="115" fill="#34D399" fontSize="11" fontWeight="bold">Gập thụ động tự nhiên</text>
            <text x="180" y="132" fill="#94A3B8" fontSize="9">Thõng chân mép giường</text>
          </svg>
        );

      case 'ex-calf-raises':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Floor */}
            <line x1="20" y1="140" x2="300" y2="140" stroke="#334155" strokeWidth="3" />
            {/* Standing body and elevated heels */}
            <line x1="160" y1="40" x2="160" y2="100" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Calves up on toes */}
            <line x1="160" y1="100" x2="160" y2="132" stroke="#34D399" strokeWidth="7" strokeLinecap="round" />
            {/* Heels lifted off floor */}
            <polygon points="152,132 168,132 160,124" fill="#F59E0B" />
            {/* Upward arrows */}
            <line x1="135" y1="130" x2="135" y2="105" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="135,100 131,108 139,108" fill="#38BDF8" />
            <text x="135" y="90" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">Nhón gót</text>
            <text x="210" y="105" fill="#34D399" fontSize="11" fontWeight="bold">Siết bắp chuối 3s</text>
          </svg>
        );

      case 'ex-mini-squats':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Wall */}
            <line x1="70" y1="20" x2="70" y2="150" stroke="#334155" strokeWidth="4" />
            {/* Floor */}
            <line x1="20" y1="145" x2="300" y2="145" stroke="#334155" strokeWidth="3" />
            {/* Back sliding down wall */}
            <line x1="75" y1="50" x2="75" y2="90" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Thigh 30-45 deg flexion */}
            <line x1="75" y1="90" x2="125" y2="110" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            {/* Shin to floor */}
            <line x1="125" y1="110" x2="125" y2="145" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Safe Squat Arc */}
            <text x="160" y="90" fill="#34D399" fontSize="11" fontWeight="bold">Góc gối 30°–45°</text>
            <text x="160" y="108" fill="#F59E0B" fontSize="9">Đầu gối không vượt quá mũi chân</text>
          </svg>
        );

      case 'ex-glute-bridge':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Floor */}
            <line x1="20" y1="135" x2="300" y2="135" stroke="#334155" strokeWidth="3" />
            {/* Upper back on floor */}
            <line x1="50" y1="130" x2="90" y2="120" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
            {/* Elevated pelvis & thighs in straight bridge */}
            <line x1="90" y1="120" x2="180" y2="75" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            {/* Lower leg down to floor */}
            <line x1="180" y1="75" x2="205" y2="135" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
            {/* Glute highlight */}
            <circle cx="120" cy="105" r="12" fill={isHold ? 'rgba(52,211,153,0.5)' : 'rgba(245,158,11,0.3)'} className={isHold ? 'animate-pulse' : ''} />
            <text x="120" y="60" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold">Siết mông & Nâng hông cao</text>
            <text x="120" y="74" textAnchor="middle" fill="#94A3B8" fontSize="9">Thẳng hàng vai - hông - gối</text>
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 320 160" className="w-full h-full">
            {/* Default rehab posture */}
            <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" strokeWidth="3" />
            <path d="M 60 115 Q 140 100 240 120" fill="none" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            <circle cx="150" cy="108" r="8" fill="#38BDF8" className="animate-pulse" />
            <text x="160" y="80" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="bold">
              {exerciseName || 'Phục hồi chức năng gối'}
            </text>
            <text x="160" y="100" textAnchor="middle" fill="#94A3B8" fontSize="10">
              Thực hiện đúng biên độ & kiểm soát nhịp thở
            </text>
          </svg>
        );
    }
  };

  return (
    <div className="w-full bg-[#11131A] border border-white/[0.08] rounded-2xl p-3 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background glow for Hold state */}
      {isHold && (
        <div className="absolute inset-0 bg-emerald-500/[0.06] animate-pulse pointer-events-none" />
      )}

      {/* Visual Canvas */}
      <div className="w-full h-36 sm:h-40 flex items-center justify-center">
        {renderVisualIllustration()}
      </div>

      {/* Safety Badge */}
      <div className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-400 font-light">
        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
        <span>Mô phỏng giải phẫu chuẩn y khoa • Tải trọng an toàn</span>
      </div>
    </div>
  );
}
