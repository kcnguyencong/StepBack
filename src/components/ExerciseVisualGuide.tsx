'use client';

import React, { useState } from 'react';
import {
  Play,
  Video,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Compass,
  CheckCircle2,
  Maximize2,
  ExternalLink,
  Flame,
  Layers,
  Sparkles
} from 'lucide-react';

export interface ExerciseGuideData {
  youtubeId: string;
  targetMuscles: string[];
  safeAngleLabel: string;
  safeAngleDegrees?: number;
  weightBearingNotice?: string;
  keyDoctorCues: {
    correctForm: string;
    commonMistake: string;
    targetSensation: string;
  };
}

const EXERCISE_CLINICAL_DATA: Record<string, ExerciseGuideData> = {
  'ex-ankle-pumps': {
    youtubeId: '-twMbBmHwso',
    targetMuscles: ['Cơ bắp chuối (Gastrocnemius)', 'Cơ dép (Soleus)', 'Cổ chân'],
    safeAngleLabel: 'Biên độ tự do 0°–45°',
    safeAngleDegrees: 45,
    keyDoctorCues: {
      correctForm: 'Kéo mũi chân hướng về phía đầu hết cỡ giữ 3 giây, sau đó duỗi thẳng mũi chân về trước 3 giây.',
      commonMistake: 'Xoay cổ chân vòng tròn quá sớm hoặc gồng cứng đầu gối.',
      targetSensation: 'Cảm giác bắp chân co thắt nhịp nhàng, tuần hoàn máu lưu thông ấm dần chi dưới.',
    },
  },
  'ex-quad-sets': {
    youtubeId: 'au62CidApd0',
    targetMuscles: ['Cơ rộng trong (VMO)', 'Cơ tứ đầu đùi (Quadriceps)'],
    safeAngleLabel: 'Duỗi thẳng 0° tuyệt đối',
    safeAngleDegrees: 0,
    keyDoctorCues: {
      correctForm: 'Đặt khăn cuộn nhỏ dưới khoeo. Gồng cứng đùi trước, ấn mạnh gối xuống giường, cảm nhận xương bánh chè kéo lên.',
      commonMistake: 'Nín thở khi gồng cơ, hoặc dùng cơ mông thay vì siết đùi trước.',
      targetSensation: 'Cơ đùi trước căng cứng như khối đá trong suốt 10 giây giữ.',
    },
  },
  'ex-heel-props': {
    youtubeId: '0bK5iXy1tqE',
    targetMuscles: ['Bao khớp sau', 'Mảnh ghép dây chằng ACL (Duỗi 0°)'],
    safeAngleLabel: 'Duỗi thẳng 0° (Trọng lực tự do)',
    safeAngleDegrees: 0,
    keyDoctorCues: {
      correctForm: 'Kê khăn cuộn hoặc gối dưới gót chân. Để khớp gối tự do võng xuống dưới tác động của trọng lực.',
      commonMistake: 'Chèn gối đệm dưới khoeo chân (làm gối bị co rút gập vĩnh viễn).',
      targetSensation: 'Căng tức nhẹ vừa phải ở khoeo chân sau. Thư giãn hoàn toàn bắp đùi.',
    },
  },
  'ex-heel-slides': {
    youtubeId: 'dGMX3eWb30g',
    targetMuscles: ['Cơ gân khoeo (Hamstrings)', 'Bao khớp gối'],
    safeAngleLabel: 'Khâu sụn: ≤ 90° | ACL: ≤ 110°',
    safeAngleDegrees: 90,
    keyDoctorCues: {
      correctForm: 'Gót chân luôn chạm mặt giường khi trượt kéo về phía mông. Dùng khăn vải trợ lực nếu cần.',
      commonMistake: 'Nhấc bàn chân lên khỏi giường khi gập, hoặc ép gối gập quá góc an toàn chỉ định.',
      targetSensation: 'Căng giãn căng tức có kiểm soát phía trước gối, không có cảm giác nhói sắc.',
    },
  },
  'ex-slr': {
    youtubeId: 'Cv03_dqicsA',
    targetMuscles: ['Cơ thẳng đùi (Rectus Femoris)', 'Cơ thắt lưng chậu'],
    safeAngleLabel: 'Nâng 30°–45° • Khóa thẳng gối 0°',
    safeAngleDegrees: 35,
    keyDoctorCues: {
      correctForm: 'Gồng cơ tứ đầu khóa gối thẳng tuyệt đối 0° trước khi nhấc chân lên cách giường 30cm.',
      commonMistake: 'Gối bị cong võng (Extension Lag) khi nhấc chân lên khỏi giường.',
      targetSensation: 'Mỏi bắp đùi trước và vùng bẹn, khớp gối được giữ thẳng tắp như chiếc thước kẻ.',
    },
  },
  'ex-seated-flexion': {
    youtubeId: 'oW2Z2GuhsYc',
    targetMuscles: ['Biên độ gập gối thụ động (Passive ROM)'],
    safeAngleLabel: 'Thõng chân tự nhiên mép giường',
    safeAngleDegrees: 90,
    keyDoctorCues: {
      correctForm: 'Ngồi sát mép giường/bàn cao, dùng chân lành đỡ dưới cổ chân phẫu thuật để hạ dần cẳng chân xuống.',
      commonMistake: 'Dùng lực chân mổ để co giật hoặc gập đột ngột.',
      targetSensation: 'Khớp gối trơn tru gập dần theo trọng lực, thư giãn hoàn toàn nhóm cơ đùi.',
    },
  },
  'ex-calf-raises': {
    youtubeId: 'q_hT_n1PjD4',
    targetMuscles: ['Cơ tam đầu cẳng chân (Bắp chuối & Gân gót Achilles)'],
    safeAngleLabel: 'Tì đè theo tiến độ tuần mổ',
    safeAngleDegrees: 30,
    keyDoctorCues: {
      correctForm: 'Hai tay vịn nhẹ mép bàn giữ thăng bằng. Nhón đều cả 2 gót chân lên cao nhất có thể, giữ 2-3s rồi hạ chậm.',
      commonMistake: 'Dồn toàn bộ trọng lượng cơ thể sang chân lành, chân phẫu thuật nhón hờ.',
      targetSensation: 'Bắp chuối hai bên siết chặt đều, cổ chân vững vàng.',
    },
  },
  'ex-mini-squats': {
    youtubeId: 'r_oQk0v7Y-0',
    targetMuscles: ['Cơ đùi trước & Cơ mông (Co cơ bảo vệ ACL)'],
    safeAngleLabel: 'Góc gập 30°–45° an toàn',
    safeAngleDegrees: 45,
    keyDoctorCues: {
      correctForm: 'Lưng tựa sát vào tường, hai chân rộng bằng vai, trượt lưng xuống từ từ đến góc gối 30°–45° rồi đẩy lên.',
      commonMistake: 'Đầu gối vượt quá mũi chân hoặc hai đầu gối chụm vào nhau (Knee Valgus).',
      targetSensation: 'Căng cơ đùi trước và cơ mông, khớp gối không có cảm giác cọ xát xương.',
    },
  },
  'ex-glute-bridge': {
    youtubeId: 'XLXGydU5DdU',
    targetMuscles: ['Cơ mông lớn (Gluteus Maximus)', 'Chuỗi cơ sau'],
    safeAngleLabel: 'Nâng hông thẳng hàng vai - gối',
    safeAngleDegrees: 0,
    keyDoctorCues: {
      correctForm: 'Nằm co gối, ấn gót chân xuống sàn nâng xương chậu lên cao tạo thành đường thẳng từ vai đến gối.',
      commonMistake: 'Võng lưng dưới quá mức thay vì dùng cơ mông để nâng.',
      targetSensation: 'Cơ mông siết chặt cứng ở đỉnh động tác trong 3-5 giây.',
    },
  },
};

const DEFAULT_GUIDE_DATA: ExerciseGuideData = {
  youtubeId: 'au62CidApd0',
  targetMuscles: ['Cơ tứ đầu đùi', 'Ổn định khớp gối'],
  safeAngleLabel: 'Biên độ theo giai đoạn phẫu thuật',
  safeAngleDegrees: 90,
  keyDoctorCues: {
    correctForm: 'Thực hiện động tác chậm rãi, kiểm soát từng nhịp co và duỗi cơ.',
    commonMistake: 'Vội vàng tập nhanh hoặc ráng sức quá ngưỡng đau cho phép.',
    targetSensation: 'Mỏi cơ vừa phải, không xuất hiện cơn đau buốt nhói tại khớp.',
  },
};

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
  const [tab, setTab] = useState<'video' | 'hud'>('video');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const guide = EXERCISE_CLINICAL_DATA[exerciseId] || DEFAULT_GUIDE_DATA;
  const isHold = activePhase === 'HOLD';

  return (
    <div className="w-full bg-[#12141C] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl flex flex-col text-left">
      {/* Top Segmented Header */}
      <div className="p-3 bg-[#181B26] border-b border-white/[0.06] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 p-1 bg-[#0F1017] border border-white/[0.08] rounded-2xl text-xs">
          <button
            type="button"
            onClick={() => setTab('video')}
            className={`py-1 px-3 rounded-xl font-medium transition flex items-center gap-1.5 ${
              tab === 'video'
                ? 'bg-white text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-3.5 h-3.5 text-emerald-600" />
            <span>Video Bác sĩ thực tế</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('hud')}
            className={`py-1 px-3 rounded-xl font-medium transition flex items-center gap-1.5 ${
              tab === 'hud'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Bản đồ Cơ & Góc Y khoa</span>
          </button>
        </div>

        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full hidden sm:inline-block">
          Chuẩn y khoa MOON / MGH
        </span>
      </div>

      {/* Main Visual Display */}
      {tab === 'video' ? (
        <div className="relative w-full aspect-video bg-black/90 flex items-center justify-center overflow-hidden group">
          {isPlaying ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${guide.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${guide.youtubeId}&controls=1&rel=0&modestbranding=1`}
              title={exerciseName || 'Video hướng dẫn bài tập phục hồi ACL'}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              {/* High-res YouTube Thumbnail */}
              <img
                src={`https://img.youtube.com/vi/${guide.youtubeId}/hqdefault.jpg`}
                alt={exerciseName || 'Video thumbnail'}
                className="absolute inset-0 w-full h-full object-cover opacity-60 filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12141C] via-black/40 to-black/20" />

              {/* Play Button */}
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="relative z-10 w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 flex items-center justify-center shadow-[0_0_25px_rgba(52,211,153,0.6)] transition group-hover:scale-110"
              >
                <Play className="w-7 h-7 fill-current ml-1" />
              </button>

              <div className="relative z-10 mt-3 text-center px-4">
                <span className="text-xs font-semibold text-white drop-shadow block">
                  Bấm để xem video mẫu của Chuyên gia Vật lý Trị liệu
                </span>
                <span className="text-[10px] text-emerald-400 font-light mt-0.5 block">
                  Tự động lặp lại • Không quảng cáo
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Biomechanical HUD View */
        <div className="p-4 space-y-3.5 bg-gradient-to-b from-[#141724] to-[#10121A]">
          {/* Telemetry Row */}
          <div className="grid grid-cols-2 gap-2.5">
            {/* Target Muscle Box */}
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                Nhóm cơ mục tiêu
              </span>
              <div className="space-y-0.5">
                {guide.targetMuscles.map((muscle, idx) => (
                  <span
                    key={idx}
                    className={`text-xs font-semibold block ${
                      idx === 0 ? 'text-emerald-300' : 'text-slate-300 font-normal'
                    }`}
                  >
                    • {muscle}
                  </span>
                ))}
              </div>
            </div>

            {/* Safe Angle Box */}
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-400" />
                Góc an toàn
              </span>
              <div className="text-xs font-bold text-white pt-1">
                {guide.safeAngleLabel}
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-1.5">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 rounded-full"
                  style={{
                    width: `${Math.min(100, Math.max(15, (guide.safeAngleDegrees || 45) / 1.2))}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* 3 Clinical Doctor Cues */}
          <div className="space-y-2 bg-[#181B26] border border-white/[0.06] rounded-2xl p-3.5 text-xs">
            <div className="flex items-start gap-2.5 text-slate-300 leading-relaxed font-light">
              <span className="text-emerald-400 font-bold shrink-0">✓ Form chuẩn:</span>
              <span>{guide.keyDoctorCues.correctForm}</span>
            </div>

            <div className="flex items-start gap-2.5 text-amber-300/90 leading-relaxed font-light border-t border-white/[0.05] pt-2">
              <span className="text-amber-400 font-bold shrink-0">⚠️ Cần tránh:</span>
              <span>{guide.keyDoctorCues.commonMistake}</span>
            </div>

            <div className="flex items-start gap-2.5 text-sky-300/90 leading-relaxed font-light border-t border-white/[0.05] pt-2">
              <span className="text-sky-400 font-bold shrink-0">💡 Cảm nhận:</span>
              <span>{guide.keyDoctorCues.targetSensation}</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="px-4 py-2 bg-[#0E1017] border-t border-white/[0.05] flex items-center justify-between text-[10.5px] text-slate-400 font-light">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          Kiểm định phác đồ Chấn thương Chỉnh hình
        </span>
        <button
          type="button"
          onClick={() => {
            if (tab === 'video') {
              setIsPlaying(!isPlaying);
            } else {
              setTab('video');
              setIsPlaying(true);
            }
          }}
          className="text-emerald-400 hover:text-emerald-300 font-medium transition"
        >
          {isPlaying ? 'Tạm dừng video' : 'Mở xem video'}
        </button>
      </div>
    </div>
  );
}
