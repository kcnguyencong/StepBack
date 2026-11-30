'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  X,
  PhoneCall,
  Activity,
  HeartPulse,
  Flame,
  Droplets,
  Thermometer,
  ShieldCheck,
  ChevronRight,
  Info
} from 'lucide-react';

interface ClinicalSafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ClinicalSafetyModal({ isOpen, onClose }: ClinicalSafetyModalProps) {
  const [activeTab, setActiveTab] = useState<'red_flags' | 'disclaimer'>('red_flags');

  if (!isOpen) return null;

  const RED_FLAGS = [
    {
      id: 'dvt',
      title: 'Huyết khối tĩnh mạch sâu (DVT)',
      severity: 'NGUY CẤP',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      icon: HeartPulse,
      signs: [
        'Bắp chân bên phẫu thuật sưng to, căng cứng, phù nề hơn rõ rệt so với chân lành.',
        'Đau tức dữ dội ở bắp chuối, đau tăng khi gập mũi bàn chân hướng lên trần nhà.',
        'Vùng da bắp chân sờ thấy ấm nóng, đỏ hoặc tái xanh bất thường.',
      ],
      action: 'DỪNG TẬP NGAY. Tuyệt đối KHÔNG xoa bóp bắp chân (tránh làm bong cục máu đông trôi lên phổi). Nằm yên và liên hệ ngay Bác sĩ phẫu thuật hoặc tới phòng cấp cứu gần nhất.',
    },
    {
      id: 'infection',
      title: 'Nhiễm trùng vết mổ & Khớp gối',
      severity: 'NGHIÊM TRỌNG',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      icon: Flame,
      signs: [
        'Vết mổ tấy đỏ, sưng nóng lan rộng ra xung quanh sau ngày thứ 5-7.',
        'Chảy dịch đục, dịch vàng hoặc mủ có mùi hôi từ các lỗ mổ nội soi.',
        'Sốt toàn thân > 38.5°C kèm cảm giác ớn lạnh, rét run kéo dài.',
      ],
      action: 'Giữ vết mổ sạch và khô. Không tự ý bôi thuốc mỡ hay kháng sinh ngoài da. Liên hệ ngay Bác sĩ mổ để được kiểm tra dịch khớp và chỉ định phác đồ kháng sinh.',
    },
    {
      id: 'effusion',
      title: 'Tràn dịch khớp gối cấp tính',
      severity: 'CẢNH BÁO CAO',
      badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      icon: Droplets,
      signs: [
        'Đầu gối sưng to phồng căng đột ngột chỉ sau vài giờ sau khi tập hoặc đi lại.',
        'Mất hoàn toàn các hõm/rãnh tự nhiên quanh xương bánh chè.',
        'Khớp gối căng tức đến mức không thể gập duỗi dù ở góc rất nhỏ.',
      ],
      action: 'Ngừng buổi tập ngay. Bất động gối bằng nẹp duỗi thẳng 0°. Nằm kê gót chân cao hơn tim 15-20cm. Chườm túi đá lạnh bọc khăn vải 20 phút. Báo cho bác sĩ điều trị để đánh giá mức độ tràn dịch.',
    },
    {
      id: 'graft_injury',
      title: 'Tiếng kêu "Rắc" đột ngột & Mất vững',
      severity: 'NGHIÊM TRỌNG',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      icon: AlertTriangle,
      signs: [
        'Nghe thấy tiếng "rắc" hoặc "bật" lớn trong gối khi bước hụt, xoắn vặn hoặc ngã.',
        'Cơn đau nhói dữ dội đột ngột, gối mất cảm giác vững chãi, cảm giác "trượt khớp".',
        'Không thể tì một phần trọng lượng cơ thể lên chân phẫu thuật.',
      ],
      action: 'Không cố gắng bước tiếp hay dẫm chân xuống đất. Dùng 2 nạng trợ lực, khóa nẹp thẳng gối và liên hệ ngay Bác sĩ phẫu thuật để được chụp MRI kiểm tra mảnh ghép hoặc vết khâu sụn chêm.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0F1015] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-gradient-to-r from-rose-950/40 via-[#161822] to-[#161822] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white tracking-tight flex items-center gap-2">
                An toàn Y tế & Báo động đỏ
              </h2>
              <p className="text-xs text-slate-400 font-light">
                Các dấu hiệu bắt buộc phải liên hệ Bác sĩ phẫu thuật
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng cảnh báo y tế"
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/[0.06] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="grid grid-cols-2 p-2 bg-[#14151D] border-b border-white/[0.06] shrink-0 text-xs font-medium">
          <button
            onClick={() => setActiveTab('red_flags')}
            className={`py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'red_flags'
                ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            4 Dấu hiệu Báo động Đỏ
          </button>
          <button
            onClick={() => setActiveTab('disclaimer')}
            className={`py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'disclaimer'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Miễn trừ Trách nhiệm
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {activeTab === 'red_flags' ? (
            <>
              {/* Doctor Notice Callout */}
              <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 rounded-2xl p-3.5 text-xs text-amber-200 flex items-start gap-3">
                <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="leading-relaxed font-light">
                  <strong className="font-semibold text-amber-300">Lưu ý quan trọng:</strong> Mỗi ca phẫu thuật đều có tính chất riêng biệt. Khi gặp bất kỳ dấu hiệu báo động đỏ nào dưới đây, vui lòng dừng tập và <strong>liên hệ trực tiếp với Bác sĩ phẫu thuật hoặc Bệnh viện nơi bạn thực hiện mổ</strong> để được thăm khám lâm sàng.
                </div>
              </div>

              {/* Red Flags List */}
              <div className="space-y-3">
                {RED_FLAGS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="bg-[#161822] border border-white/[0.08] rounded-2xl p-4 space-y-2.5 transition hover:border-white/20"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-rose-400 shrink-0" />
                          <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                          {item.severity}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-300 font-light">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                          Dấu hiệu nhận biết:
                        </span>
                        <ul className="list-disc list-inside space-y-1 pl-1 text-slate-300">
                          {item.signs.map((sign, idx) => (
                            <li key={idx} className="leading-relaxed">{sign}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-rose-950/20 border border-rose-500/20 rounded-xl p-2.5 text-xs text-rose-200/90 leading-relaxed font-light">
                        <strong className="text-rose-300 font-medium">Hành động cần làm ngay:</strong> {item.action}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* R.I.C.E Protocol Mini Capsule */}
              <div className="bg-[#12131A] border border-white/[0.06] rounded-2xl p-3.5 space-y-2 text-xs">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  Quy trình sơ cứu khẩn cấp R.I.C.E khi bị đau / sưng:
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                  <div className="bg-white/[0.03] p-2 rounded-xl">
                    <strong className="text-white">R - Rest:</strong> Dừng tập và nghỉ ngơi ngay
                  </div>
                  <div className="bg-white/[0.03] p-2 rounded-xl">
                    <strong className="text-white">I - Ice:</strong> Chườm đá lạnh có lót khăn 15-20p
                  </div>
                  <div className="bg-white/[0.03] p-2 rounded-xl">
                    <strong className="text-white">C - Compression:</strong> Quấn băng chun nhẹ nhàng
                  </div>
                  <div className="bg-white/[0.03] p-2 rounded-xl">
                    <strong className="text-white">E - Elevation:</strong> Kê gót chân cao hơn tim 15cm
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Medical Disclaimer View */
            <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-light">
              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-2.5 text-emerald-300 font-medium">
                <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-400" />
                <span>Cam kết an toàn & Nguyên tắc Y khoa AXVYRA</span>
              </div>

              <div className="space-y-3 bg-[#161822] border border-white/[0.08] rounded-2xl p-4 text-xs text-slate-300 space-y-2.5">
                <p>
                  <strong>1. Tính chất thông tin hỗ trợ:</strong> AXVYRA là nền tảng số hỗ trợ hướng dẫn bài tập phục hồi chức năng dây chằng chéo trước (ACL) và sụn chêm dựa trên các phác đồ y khoa chuẩn quốc tế (như MOON Knee Group, Mass General Brigham Sports Medicine).
                </p>
                <p>
                  <strong>2. Không thay thế chỉ định bác sĩ:</strong> Ứng dụng không thay thế cho việc chẩn đoán, đánh giá trực tiếp hay điều trị cá nhân của Bác sĩ phẫu thuật hoặc Chuyên gia vật lý trị liệu có chứng chỉ hành nghề.
                </p>
                <p>
                  <strong>3. Quyền ưu tiên cao nhất:</strong> Mỗi ca phẫu thuật có mức độ tổn thương, kỹ thuật cố định mảnh ghép và tình trạng sụn chêm khác nhau. Mọi chỉ định hoặc khuyến cáo trực tiếp từ <strong>Bác sĩ phẫu thuật điều trị của bạn</strong> luôn là ưu tiên tối cao.
                </p>
                <p>
                  <strong>4. Giới hạn an toàn:</strong> Bệnh nhân cam kết tuân thủ nghiêm ngặt các mốc góc gập an toàn và mức độ tì đè được cảnh báo trong từng tuần phục hồi. Tuyệt đối không tự ý đốt cháy giai đoạn.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/[0.08] bg-[#12131A] flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500 font-light">
            Chuẩn an toàn Y khoa AXVYRA
          </span>
          <button
            onClick={onClose}
            className="py-2.5 px-5 rounded-2xl bg-white text-slate-950 font-semibold text-xs hover:bg-slate-100 transition shadow-lg"
          >
            Đã hiểu & Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
