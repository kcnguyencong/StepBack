export type SurgeryType = 'ACL_ONLY' | 'ACL_MENISCUS_REPAIR' | 'ACL_MENISCUS_TRIM';
export type AgeGroup = 'UNDER_30' | 'AGE_31_45' | 'OVER_45';

export interface Exercise {
  id: string;
  name: string;
  englishName: string;
  phase: 1 | 2 | 3 | 4;
  holdSeconds: number;
  restSeconds: number;
  reps: number;
  sets: number;
  frequencyPerDay: number;
  targetGoal: string;
  instructions: string[];
  contraindications?: string;
  medicalSource: string;
  allowedSurgeries: SurgeryType[];
  excludedAgeGroups?: AgeGroup[];
  startTiming?: string; // Thời điểm bắt đầu an toàn sau phẫu thuật (VD: Ngày 1 sau mổ, Tuần 3...)
  minWeek?: number; // Tuần tối thiểu bắt đầu áp dụng (mặc định cho mọi loại mổ)
  minWeekBySurgery?: Partial<Record<SurgeryType, number>>; // Tuần tối thiểu riêng theo loại phẫu thuật
  phaseBySurgery?: Partial<Record<SurgeryType, 1 | 2 | 3 | 4>>; // Giai đoạn phân bổ riêng theo loại phẫu thuật

  // Compatibility fields for existing player / UI
  vietnameseName?: string;
  targetSets: number;
  targetReps: number;
  holdSec: number;
  restSec: number;
  safetyWarning?: string;
  description?: string;
  maxFlexionAngle?: number;
}

export interface PhaseRule {
  phase: 1 | 2 | 3 | 4;
  phaseNumber?: 1 | 2 | 3 | 4;
  title: string;
  weekRange: [number, number];
  durationDays?: number;
  daysRange?: [number, number];
  daysLabel?: string;
  maxFlexionAngle: Record<SurgeryType, number>;
  weightBearingStatus: Record<SurgeryType, string>;
  braceRule: Record<SurgeryType, string>;
  milestoneCriteria: string[];
  redFlags: string[];

  // Compatibility fields
  minWeeks?: number;
  maxWeeks?: number;
  weeksRange?: string;
  subtitle?: string;
  goals?: string[];
  precautions?: string[];
  forbiddenActions?: string[];
}

export const PHASE_RULES: PhaseRule[] = [
  {
    phase: 1,
    title: 'Giai đoạn 1: Kiểm soát sưng đau & Đánh thức cơ đùi',
    weekRange: [1, 2],
    durationDays: 14,
    daysRange: [1, 14],
    daysLabel: '14 ngày (Ngày 1 – 14 sau mổ)',
    maxFlexionAngle: {
      ACL_ONLY: 90,
      ACL_MENISCUS_REPAIR: 90,
      ACL_MENISCUS_TRIM: 90,
    },
    weightBearingStatus: {
      ACL_ONLY: 'Chống chân chịu lực một phần với 2 nạng (tùy mức độ đau)',
      ACL_MENISCUS_REPAIR: 'KHÔNG chống chân chịu lực (Non-weight bearing) - Đi 2 nạng hoàn toàn',
      ACL_MENISCUS_TRIM: 'Chống chân chịu lực một phần với 2 nạng theo khả năng chịu đựng',
    },
    braceRule: {
      ACL_ONLY: 'Đeo nẹp khóa thẳng 0° khi đi lại và khi ngủ',
      ACL_MENISCUS_REPAIR: 'Bắt buộc đeo nẹp khóa thẳng 0° liên tục 24/24 (chỉ tháo khi tập gập gối thụ động)',
      ACL_MENISCUS_TRIM: 'Đeo nẹp khóa thẳng 0° khi di chuyển',
    },
    milestoneCriteria: [
      'Duỗi thẳng khớp gối hoàn toàn đạt 0° (bằng chân lành)',
      'Gập gối đạt tối thiểu 70° - 90° không đau nhói',
      'Cơ tứ đầu đùi co tốt, thực hiện được nâng chân thẳng không bị rớt gối (No extensor lag)',
    ],
    redFlags: [
      'Sốt trên 38°C, vết mổ tấy đỏ, chảy dịch đục hoặc mùi hôi',
      'Bắp chân sưng to, căng cứng và đau nhức dữ dội khi gập cổ chân (nghi ngờ huyết khối tĩnh mạch sâu)',
      'Gối sưng phồng đột ngột và nóng rực sau buổi tập',
    ],
  },
  {
    phase: 2,
    title: 'Giai đoạn 2: Phục hồi biên độ vận động & Bỏ nạng',
    weekRange: [3, 6],
    durationDays: 28,
    daysRange: [15, 42],
    daysLabel: '28 ngày (Ngày 15 – 42 sau mổ)',
    maxFlexionAngle: {
      ACL_ONLY: 125,
      ACL_MENISCUS_REPAIR: 90,
      ACL_MENISCUS_TRIM: 125,
    },
    weightBearingStatus: {
      ACL_ONLY: 'Tăng dần trọng lực, tập bỏ nạng vào cuối tuần 4 nếu đi không khập khiễng',
      ACL_MENISCUS_REPAIR: 'Tiếp tục đi 2 nạng không tỳ lực hết tuần 4; tuần 5-6 bắt đầu chạm mũi chân nhẹ (Toe-touch)',
      ACL_MENISCUS_TRIM: 'Chịu lực hoàn toàn (Full weight-bearing), có thể bỏ nạng từ tuần 3-4',
    },
    braceRule: {
      ACL_ONLY: 'Mở khóa nẹp 0° - 90° khi đi lại; có thể bỏ nẹp vào tuần 4-6 theo chỉ định bác sĩ',
      ACL_MENISCUS_REPAIR: 'Giữ nẹp khóa thẳng 0° khi đi nạng; chỉ mở khóa 0°-90° khi ngồi tập',
      ACL_MENISCUS_TRIM: 'Bỏ nẹp dần khi kiểm soát tốt cơ đùi và không còn khập khiễng',
    },
    milestoneCriteria: [
      'Duy trì duỗi thẳng 0° ổn định',
      'Gập gối đạt 120°+ (với ACL đơn thuần) hoặc đủ 90° êm ái (với khâu sụn chêm)',
      'Đi bộ dáng bình thường, không tập tễnh (áp dụng cho nhóm được phép chống chân)',
    ],
    redFlags: [
      'Tiếng kêu "lục cục" kèm kẹt khớp cơ học (không thể duỗi hoặc gập tiếp)',
      'Đau nhói buốt tại khe khớp trong/ngoài (vị trí khâu sụn chêm)',
    ],
  },
  {
    phase: 3,
    title: 'Giai đoạn 3: Tăng cường sức mạnh cơ & Thăng bằng',
    weekRange: [7, 12],
    durationDays: 42,
    daysRange: [43, 84],
    daysLabel: '42 ngày (Ngày 43 – 84 sau mổ)',
    maxFlexionAngle: {
      ACL_ONLY: 135,
      ACL_MENISCUS_REPAIR: 125,
      ACL_MENISCUS_TRIM: 135,
    },
    weightBearingStatus: {
      ACL_ONLY: 'Đi lại bình thường hoàn toàn, leo cầu thang từng bậc',
      ACL_MENISCUS_REPAIR: 'Tập chịu lực tăng dần từ 50% lên 100% trong tuần 7-8, bỏ nạng hoàn toàn vào tuần 8',
      ACL_MENISCUS_TRIM: 'Sinh hoạt đi lại bình thường hoàn toàn',
    },
    braceRule: {
      ACL_ONLY: 'Không cần đeo nẹp trong sinh hoạt hàng ngày',
      ACL_MENISCUS_REPAIR: 'Bỏ nẹp hoàn toàn khi đã đi bộ vững vàng không đau',
      ACL_MENISCUS_TRIM: 'Không cần đeo nẹp',
    },
    milestoneCriteria: [
      'Biên độ gập gối đạt 130° - 135° (gần bằng chân lành)',
      'Đứng thăng bằng 1 chân mổ vững vàng trong 30 giây không rung lắc',
      'Bước lên/xuống bục cao 15cm kiểm soát tốt trục đầu gối (gối không đổ vào trong)',
    ],
    redFlags: [
      'Đầu gối có cảm giác lỏng lẻo, trượt khớp (Giving way) khi xoay người nhẹ',
      'Đau mặt trước khớp gối (đau gân bánh chè) kéo dài trên 24 giờ sau tập',
    ],
  },
  {
    phase: 4,
    title: 'Giai đoạn 4: Phục hồi sức bền & Chạy bộ cơ bản',
    weekRange: [13, 24],
    durationDays: 28,
    daysRange: [85, 112],
    daysLabel: '28+ ngày (Ngày 85 – 112+ sau mổ)',
    maxFlexionAngle: {
      ACL_ONLY: 145,
      ACL_MENISCUS_REPAIR: 135,
      ACL_MENISCUS_TRIM: 145,
    },
    weightBearingStatus: {
      ACL_ONLY: 'Tập chạy bộ đường thẳng (Jogging) từ tuần 14-16 nếu sức cơ đạt >= 80% chân lành',
      ACL_MENISCUS_REPAIR: 'Tránh ngồi xổm sâu (Deep Squat) chịu tải nặng đến hết tháng thứ 4; chạy bộ nhẹ từ tuần 16',
      ACL_MENISCUS_TRIM: 'Tập chạy bộ đường thẳng từ tuần 12-14',
    },
    braceRule: {
      ACL_ONLY: 'Không đeo nẹp',
      ACL_MENISCUS_REPAIR: 'Không đeo nẹp',
      ACL_MENISCUS_TRIM: 'Không đeo nẹp',
    },
    milestoneCriteria: [
      'Sức mạnh cơ tứ đầu và cơ gân kheo đạt >= 85% so với chân lành',
      'Chạy bộ đường thẳng 15-20 phút không sưng, không đau khớp gối',
      'Sẵn sàng bước vào giai đoạn tập chuyển hướng & trở lại thể thao (Tháng 6 - 9)',
    ],
    redFlags: [
      'Khớp gối tràn dịch sau mỗi buổi chạy bộ nhẹ',
      'Đau nhói vùng khe khớp khi thực hiện động tác Squat nông',
    ],
  },
];

export const REHAB_EXERCISES: Exercise[] = [
  {
    id: 'ex-ankle-pumps',
    name: 'Bơm cổ chân (Gập duỗi bàn chân)',
    englishName: 'Ankle Pumps',
    phase: 1,
    holdSeconds: 3,
    restSeconds: 2,
    reps: 15,
    sets: 3,
    frequencyPerDay: 4,
    targetGoal: 'Tăng tuần hoàn máu, giảm sưng nề và phòng ngừa huyết khối tĩnh mạch sâu',
    instructions: [
      'Nằm ngửa trên giường, kê cao cổ chân bằng một chiếc gối mềm.',
      'Kéo mũi bàn chân hướng về phía đầu hết mức có thể, giữ 3 giây.',
      'Duỗi thẳng mũi bàn chân về phía trước hết mức, giữ 3 giây rồi lặp lại.',
    ],
    medicalSource: 'MOON Knee Group ACL Protocol - Phase 1',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Ngay Ngày 1 sau mổ (24h đầu trên giường bệnh)',
    vietnameseName: 'Bơm cổ chân (Gập duỗi bàn chân)',
    targetSets: 3,
    targetReps: 15,
    holdSec: 3,
    restSec: 2,
  },
  {
    id: 'ex-quad-sets',
    name: 'Gồng cơ tứ đầu đùi tĩnh',
    englishName: 'Isometric Quad Sets',
    phase: 1,
    holdSeconds: 10,
    restSeconds: 5,
    reps: 10,
    sets: 3,
    frequencyPerDay: 3,
    targetGoal: 'Đánh thức nhóm cơ đùi trước, chống teo cơ và hỗ trợ duỗi thẳng gối 0°',
    instructions: [
      'Nằm ngửa hoặc ngồi duỗi thẳng hai chân trên mặt giường phẳng.',
      'Đặt một chiếc khăn cuộn nhỏ ngay dưới khoeo chân phẫu thuật.',
      'Gồng chặt cơ đùi trước, ấn mạnh mặt sau đầu gối xuống chiếc khăn (cảm nhận xương bánh chè kéo lên trên).',
      'Giữ căng tối đa trong 10 giây, thở đều (không nín thở), sau đó thả lỏng hoàn toàn 5 giây.',
    ],
    medicalSource: 'Mass General Hospital (MGH) Sports Medicine Protocol',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Ngày 1 - 2 sau mổ (khi hết thuốc tê)',
    vietnameseName: 'Gồng cơ tứ đầu đùi tĩnh',
    targetSets: 3,
    targetReps: 10,
    holdSec: 10,
    restSec: 5,
  },
  {
    id: 'ex-heel-props',
    name: 'Kê gót chân ép duỗi thẳng gối',
    englishName: 'Passive Knee Extension / Heel Props',
    phase: 1,
    holdSeconds: 300,
    restSeconds: 30,
    reps: 1,
    sets: 2,
    frequencyPerDay: 3,
    targetGoal: 'Đạt độ duỗi thẳng tuyệt đối 0° ngay trong 2 tuần đầu (quan trọng nhất)',
    instructions: [
      'Nằm ngửa, đặt một chiếc gối hoặc khăn cuộn dày dưới gót chân phẫu thuật.',
      'Để vùng khoeo chân lơ lửng hoàn toàn trên không (tuyệt đối KHÔNG kê gối dưới khoeo chân).',
      'Thả lỏng toàn bộ cơ đùi để trọng lực tự kéo đầu gối duỗi thẳng tự nhiên trong 5-10 phút.',
    ],
    contraindications: 'Không đè vật nặng lên xương bánh chè nếu cảm thấy đau buốt bên trong khớp.',
    medicalSource: 'MOON Knee Group - Extension Restoration Guideline',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Ngày 1 - 3 sau mổ (quan trọng nhất để duỗi 0°)',
    vietnameseName: 'Kê gót chân ép duỗi thẳng gối',
    targetSets: 2,
    targetReps: 1,
    holdSec: 300,
    restSec: 30,
  },
  {
    id: 'ex-heel-slides',
    name: 'Trượt gót chân gập gối thụ động',
    englishName: 'Heel Slides (Supine)',
    phase: 1,
    holdSeconds: 5,
    restSeconds: 5,
    reps: 10,
    sets: 2,
    frequencyPerDay: 3,
    targetGoal: 'Tăng dần biên độ gập gối an toàn (tối đa 90° trong 2 tuần đầu)',
    instructions: [
      'Nằm ngửa, đi tất trơn hoặc đặt một túi nilon dưới gót chân để giảm ma sát.',
      'Từ từ kéo gót chân trượt trên mặt giường về phía mông cho đến khi thấy khớp gối căng nhẹ.',
      'Giữ nguyên tại điểm căng trong 5 giây, sau đó từ từ trượt chân duỗi thẳng lại vị trí ban đầu.',
    ],
    contraindications: 'Với ca KHÂU SỤN CHÊM: Tuyệt đối dừng lại khi đạt góc 90°, không dùng tay ép quá mức.',
    medicalSource: 'Hospital for Special Surgery (HSS) ACL/Meniscus Protocol',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Ngày 3 - 5 sau mổ (khi vết mổ bớt sưng)',
    vietnameseName: 'Trượt gót chân gập gối thụ động',
    targetSets: 2,
    targetReps: 10,
    holdSec: 5,
    restSec: 5,
    safetyWarning: 'Với ca KHÂU SỤN CHÊM: Tuyệt đối dừng lại khi đạt góc 90°.',
  },
  {
    id: 'ex-slr',
    name: 'Nâng chân thẳng nằm ngửa (SLR)',
    englishName: 'Supine Straight Leg Raise (SLR)',
    phase: 1,
    minWeek: 1,
    holdSeconds: 5,
    restSeconds: 5,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Tăng sức mạnh cơ gấp hông và cơ tứ đầu đùi mà không gây áp lực lên dây chằng mới',
    instructions: [
      'Co chân lành chống bàn chân xuống giường để bảo vệ cột sống thắt lưng.',
      'Với chân phẫu thuật: Gồng chặt cơ đùi trước để khóa thẳng đầu gối hoàn toàn.',
      'Từ từ nâng cả chân phẫu thuật lên cao khoảng 30-40cm (ngang tầm đùi chân lành), giữ 5 giây.',
      'Hạ chân xuống thật chậm trong 3 giây. Nếu đầu gối bị chùng khi nâng, hãy đeo nẹp khóa thẳng khi tập.',
    ],
    medicalSource: 'UPMC Sports Surgery Clinic / Phác đồ Bộ Y tế Việt Nam',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Ngày 3 - 7 sau mổ (khi gồng đùi chắc chắn)',
    vietnameseName: 'Nâng chân thẳng nằm ngửa (SLR)',
    targetSets: 3,
    targetReps: 10,
    holdSec: 5,
    restSec: 5,
  },
  {
    id: 'ex-patellar-mobilization',
    name: 'Di động xương bánh chè chống dính khớp',
    englishName: 'Passive Patellar Mobilization',
    phase: 2,
    minWeek: 3,
    holdSeconds: 5,
    restSeconds: 3,
    reps: 10,
    sets: 2,
    frequencyPerDay: 2,
    targetGoal: 'Giải phóng mô sẹo quanh xương bánh chè, giúp gập duỗi gối trơn tru và chống cứng khớp',
    instructions: [
      'Ngồi duỗi thẳng chân thoải mái trên giường, THẢ LỎNG HOÀN TOÀN cơ đùi trước (không gồng).',
      'Dùng hai ngón cái và ngón trỏ đẩy nhẹ nhàng xương bánh chè lên trên, xuống dưới, sang trái và sang phải.',
      'Giữ nhẹ ở mỗi chiều 5 giây. Chỉ thực hiện khi vết mổ đã khô kín miệng.',
    ],
    contraindications: 'Không ấn trực tiếp vào vết khâu chưa cắt chỉ hoặc khi gối đang sưng nóng đỏ.',
    medicalSource: 'Prof. Etienne Cavaignac & MOON ACL Phase 1–2 Protocol',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 3 sau mổ (Sau khi vết mổ đã khô kín, nằm giường tập)',
    vietnameseName: 'Di động xương bánh chè chống dính khớp',
    targetSets: 2,
    targetReps: 10,
    holdSec: 5,
    restSec: 3,
  },
  {
    id: 'ex-seated-flexion',
    name: 'Ngồi mép giường gập gối chủ động có hỗ trợ',
    englishName: 'Seated Assisted Knee Flexion',
    phase: 2,
    minWeek: 3,
    holdSeconds: 10,
    restSeconds: 5,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Mở rộng biên độ gập gối êm ái bằng trọng lực cẳng chân (Tuần 3+)',
    instructions: [
      'Ngồi vững trên mép giường hoặc ghế cao, hai đùi đặt hoàn toàn trên mặt ghế.',
      'Thả lỏng cẳng chân phẫu thuật để trọng lực kéo gập tự nhiên xuống.',
      'Dùng cổ chân lành đặt nhẹ phía trước cổ chân mổ để hỗ trợ ép gập thêm một chút đến ngưỡng căng chịu được, giữ 10 giây.',
    ],
    contraindications: 'Ca KHÂU SỤN CHÊM không ép quá 90° cho đến hết tuần thứ 6.',
    medicalSource: 'Mass General Hospital (MGH) Sports Medicine - Phase 2',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 3 sau mổ (Bắt đầu GĐ 2, chưa cần bỏ nạng)',
    vietnameseName: 'Ngồi mép giường gập gối có hỗ trợ',
    targetSets: 3,
    targetReps: 10,
    holdSec: 10,
    restSec: 5,
    safetyWarning: 'Ca KHÂU SỤN CHÊM không ép quá 90° đến hết tuần thứ 6.',
  },
  {
    id: 'ex-4way-slr',
    name: 'Nâng chân thẳng 4 hướng không tì lực (Nằm giường)',
    englishName: '4-Way Straight Leg Raises (Supine / Side-Lying / Prone)',
    phase: 2,
    minWeek: 3,
    holdSeconds: 5,
    restSeconds: 5,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Tăng sức mạnh toàn diện cơ đùi, cơ mông nhỡ & gân hông mà không gây tải đè lên khớp gối',
    instructions: [
      'Hướng 1 (Nằm ngửa): Khóa thẳng gối 0°, nâng chân mổ lên 30-40cm giữ 5 giây.',
      'Hướng 2 (Nằm nghiêng chân lành dưới): Nâng chân mổ thẳng hướng lên trần (Dạng hông - tập cơ mông nhỡ), giữ 5 giây.',
      'Hướng 3 (Nằm nghiêng chân mổ dưới): Đưa chân mổ nâng nhẹ vào trong (Khép hông), giữ 5 giây.',
      'Hướng 4 (Nằm sấp): Giữ thẳng gối, nhấc nhẹ đùi ra sau 15-20cm (Duỗi hông), giữ 5 giây.',
    ],
    contraindications: 'Giữ gối khóa thẳng tuyệt đối 0° (hoặc đeo nẹp khóa thẳng nếu cơ đùi còn yếu). Hoàn toàn an toàn khi đang đi nạng.',
    medicalSource: 'CU Anschutz Orthopedics / MOON Phase 2 Non-Weight-Bearing',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 3 sau mổ (An toàn tuyệt đối cho cả ca đang đi nạng / NWB)',
    vietnameseName: 'Nâng chân thẳng 4 hướng (Nằm giường)',
    targetSets: 3,
    targetReps: 10,
    holdSec: 5,
    restSec: 5,
    safetyWarning: 'Khóa thẳng gối 0° khi nâng; đeo nẹp thẳng nếu gối bị chùng.',
  },
  {
    id: 'ex-weight-shifts',
    name: 'Tập chuyển trọng lượng sang chân mổ (Có nạng / Điểm tựa)',
    englishName: 'Assisted Weight Shifts (Side-to-Side / Forward-Back)',
    phase: 2,
    minWeek: 3,
    holdSeconds: 5,
    restSeconds: 5,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Tái lập cảm giác chịu lực bàn chân và chuẩn bị bỏ nạng an toàn trong tuần 3–4',
    instructions: [
      'Đứng thẳng cạnh bàn bếp vững chắc hoặc giữ 2 nạng nách hai bên (đeo nẹp theo chỉ định).',
      'Hai chân mở rộng bằng vai, bàn chân phẫu thuật chạm phẳng xuống sàn.',
      'Từ từ chuyển trọng lượng cơ thể sang bên chân phẫu thuật (bắt đầu từ 30-50%, tăng dần theo ngưỡng không đau), giữ 5 giây rồi chuyển lại chân lành.',
    ],
    contraindications: 'KHÔNG áp dụng cho ca KHÂU SỤN CHÊM trong tuần 3-4 (phải đi nạng không tì lực NWB hết tuần 4).',
    medicalSource: 'UPMC Sports Surgery Clinic / NHS Partial Weight Bearing Protocol',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 3 sau mổ (ACL đơn thuần / Cắt sụn chêm tập bỏ nạng)',
    vietnameseName: 'Tập chuyển trọng lượng có điểm tựa',
    targetSets: 3,
    targetReps: 10,
    holdSec: 5,
    restSec: 5,
    safetyWarning: 'Dừng lại nếu thấy đau nhói khe khớp; luôn có tay vịn chắc chắn.',
  },
  {
    id: 'ex-toe-touch-gait',
    name: 'Tập chạm mũi chân nhẹ có 2 nạng (Toe-Touch Weight Bearing)',
    englishName: 'Toe-Touch / Partial Weight Bearing with Crutches',
    phase: 2,
    minWeek: 5,
    holdSeconds: 5,
    restSeconds: 5,
    reps: 12,
    sets: 2,
    frequencyPerDay: 2,
    targetGoal: 'Làm quen cảm giác tiếp đất nhẹ nhàng (10-20% trọng lượng) ở tuần 5–6 cho ca khâu sụn chêm',
    instructions: [
      'Đeo nẹp khóa thẳng 0° và dùng 2 nạng chịu phần lớn trọng lượng cơ thể qua hai tay.',
      'Khi bước chân phẫu thuật ra trước, chỉ đặt nhẹ mũi/bàn chân chạm mặt sàn như dẫm lên vỏ trứng (khoảng 10-20% sức nặng).',
      'Giữ cảm giác tiếp đất cân bằng trong 5 giây rồi chuyển bước nhịp nhàng với 2 nạng.',
    ],
    contraindications: 'Chỉ thực hiện từ Tuần 5–6 sau mổ khi bác sĩ cho phép chuyển từ không tì (NWB) sang chạm mũi chân (TTWB).',
    medicalSource: 'HSS & Fowler Kennedy Meniscus Repair Post-Op Protocol',
    allowedSurgeries: ['ACL_MENISCUS_REPAIR'],
    startTiming: 'Tuần 5 – 6 sau mổ (Riêng cho ca Khâu sụn chêm)',
    vietnameseName: 'Chạm mũi chân nhẹ với 2 nạng (TTWB)',
    targetSets: 2,
    targetReps: 12,
    holdSec: 5,
    restSec: 5,
    safetyWarning: 'Không dồn quá 20% trọng lượng cơ thể lên chân mổ trong tuần 5–6.',
  },
  {
    id: 'ex-stationary-bike',
    name: 'Đạp xe tĩnh lấy biên độ (Không kháng lực)',
    englishName: 'Stationary Cycling for ROM (Zero Resistance)',
    phase: 2,
    phaseBySurgery: {
      ACL_ONLY: 2,
      ACL_MENISCUS_TRIM: 2,
      ACL_MENISCUS_REPAIR: 3,
    },
    minWeek: 4,
    minWeekBySurgery: {
      ACL_ONLY: 4,
      ACL_MENISCUS_TRIM: 4,
      ACL_MENISCUS_REPAIR: 7,
    },
    holdSeconds: 60,
    restSeconds: 30,
    reps: 5,
    sets: 1,
    frequencyPerDay: 1,
    targetGoal: 'Bôi trơn dịch khớp và tăng dần góc gập gối tự nhiên không gây lực xoắn vặn',
    instructions: [
      'Chỉnh yên xe cao hơn mức bình thường một chút để giảm áp lực gập sâu lên khớp gối.',
      'Đặt mức kháng lực bằng 0 (nhẹ nhất). Nếu gối chưa đủ góc xoay hết vòng (~105-110°), chỉ đạp nửa vòng tới - lui như quả lắc.',
      'Khi đã gập đủ êm ái, đạp tròn vòng chậm rãi 5-10 phút. Chân lành hỗ trợ điều tiết nhịp.',
    ],
    contraindications: 'KHÔNG đạp hết vòng nếu gối chưa gập đạt 105–110°. Ca KHÂU SỤN CHÊM chỉ tập từ Tuần 7.',
    medicalSource: 'MOON Knee Group & Prof. Cavaignac ACL Protocol',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 4 (ACL đơn thuần) • Tuần 7 (Khâu sụn chêm)',
    vietnameseName: 'Đạp xe tĩnh không kháng lực',
    targetSets: 1,
    targetReps: 5,
    holdSec: 60,
    restSec: 30,
    safetyWarning: 'Chỉ đạp tròn vòng khi gối gập đạt ≥ 105° không đau.',
  },
  {
    id: 'ex-calf-raises',
    name: 'Nhún gót chân hai chân (Bám điểm tựa vững)',
    englishName: 'Double-Leg Supported Calf Raises',
    phase: 2,
    phaseBySurgery: {
      ACL_ONLY: 2,
      ACL_MENISCUS_TRIM: 2,
      ACL_MENISCUS_REPAIR: 3,
    },
    minWeek: 4,
    minWeekBySurgery: {
      ACL_ONLY: 4,
      ACL_MENISCUS_TRIM: 4,
      ACL_MENISCUS_REPAIR: 7,
    },
    holdSeconds: 3,
    restSeconds: 3,
    reps: 12,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Phục hồi sức mạnh cơ bắp chân và lực đẩy bàn chân khi chuẩn bị đi bộ không nạng',
    instructions: [
      'Đứng thẳng, hai tay bám chắc vào thành ghế cao hoặc mặt bàn vững trước mặt.',
      'Chỉ tập khi đã đứng trụ được hai chân không đau và không sưng khớp.',
      'Từ từ kiễng cả hai gót chân lên cao nhất có thể, dồn lực đều hai chân, giữ 3 giây rồi hạ chậm.',
    ],
    contraindications: 'Không tập khi còn đang phải đi 2 nạng không tì lực. Ca KHÂU SỤN CHÊM dời sang Tuần 7+ (GĐ 3).',
    medicalSource: 'MGH Sports Medicine Rehabilitation Guidelines',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 4–5 (ACL/Cắt sụn đã bỏ nạng) • Tuần 7 (Khâu sụn chêm)',
    vietnameseName: 'Nhún gót chân hai chân (Bám điểm tựa)',
    targetSets: 3,
    targetReps: 12,
    holdSec: 3,
    restSec: 3,
  },
  {
    id: 'ex-glute-bridge',
    name: 'Cầu mông hai chân (Glute Bridge)',
    englishName: 'Double-Leg Glute Bridge',
    phase: 2,
    phaseBySurgery: {
      ACL_ONLY: 2,
      ACL_MENISCUS_TRIM: 2,
      ACL_MENISCUS_REPAIR: 3,
    },
    minWeek: 4,
    minWeekBySurgery: {
      ACL_ONLY: 4,
      ACL_MENISCUS_TRIM: 4,
      ACL_MENISCUS_REPAIR: 7,
    },
    holdSeconds: 5,
    restSeconds: 3,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Kích hoạt nhóm cơ mông lớn và cơ gân khoeo hỗ trợ bảo vệ dây chằng ACL',
    instructions: [
      'Nằm ngửa trên sàn, co hai gối khoảng 70-90°, hai bàn chân đặt phẳng trên mặt sàn rộng bằng hông.',
      'Siết chặt cơ bụng và cơ mông, ấn nhẹ gót chân xuống sàn nâng hông lên cao thành đường thẳng.',
      'Giữ vững ở đỉnh 5 giây, thở đều rồi từ từ hạ hông xuống.',
    ],
    contraindications: 'Nếu lấy gân Hamstring tự thân hoặc khâu sụn chêm, tránh co gồng gân khoeo mạnh quá sớm trước Tuần 4–6.',
    medicalSource: 'HSS Sports Medicine & Prof. Cavaignac ACL Protocol',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 4 (ACL/Cắt sụn) • Tuần 7 (Khâu sụn chêm)',
    vietnameseName: 'Cầu mông hai chân (Glute Bridge)',
    targetSets: 3,
    targetReps: 10,
    holdSec: 5,
    restSec: 3,
  },
  {
    id: 'ex-mini-squats',
    name: 'Squat nông dựa tường (0° - 45°)',
    englishName: 'Wall Mini Squats / Wall Slides',
    phase: 2,
    phaseBySurgery: {
      ACL_ONLY: 2,
      ACL_MENISCUS_TRIM: 2,
      ACL_MENISCUS_REPAIR: 3,
    },
    minWeek: 5,
    minWeekBySurgery: {
      ACL_ONLY: 5,
      ACL_MENISCUS_TRIM: 5,
      ACL_MENISCUS_REPAIR: 8,
    },
    holdSeconds: 5,
    restSeconds: 5,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Tập co đồng vận cơ tứ đầu & gân khoeo (chuỗi đóng) bảo vệ dây chằng ACL khi đứng',
    instructions: [
      'Chỉ bắt đầu khi ĐÃ BỎ NẠNG hoàn toàn và đi bộ không khập khiễng.',
      'Đứng tựa lưng vào tường phẳng, hai chân cách tường khoảng 30-40cm, rộng bằng vai.',
      'Từ từ trượt lưng xuống tường gập gối tối đa 30°–45° (không bao giờ gập sâu quá 60°).',
      'Giữ gối thẳng hàng với ngón chân thứ hai, không để đầu gối chụm vào trong. Giữ 5 giây rồi đứng thẳng lại.',
    ],
    contraindications: 'TUYỆT ĐỐI KHÔNG tập khi còn đi nạng. Ca KHÂU SỤN CHÊM phải đợi sang Tuần 8 (GĐ 3) khi chịu lực hoàn toàn 100%.',
    medicalSource: 'MOON Knee Group Phase 2–3 Closed-Chain Guidelines',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 5–6 (ACL sau khi bỏ nạng) • Tuần 8 (Khâu sụn chêm)',
    vietnameseName: 'Squat nông dựa tường (0° - 45°)',
    targetSets: 3,
    targetReps: 10,
    holdSec: 5,
    restSec: 5,
    safetyWarning: 'Chỉ tập sau khi đã bỏ nạng hoàn toàn & không sưng đau.',
  },
  {
    id: 'ex-single-leg-balance',
    name: 'Đứng thăng bằng một chân chân mổ',
    englishName: 'Single-Leg Balance',
    phase: 3,
    minWeek: 7,
    minWeekBySurgery: {
      ACL_ONLY: 7,
      ACL_MENISCUS_TRIM: 7,
      ACL_MENISCUS_REPAIR: 8,
    },
    holdSeconds: 30,
    restSeconds: 15,
    reps: 3,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Tái huấn luyện cảm thụ bản thể (Proprioception) và sự ổn định khớp gối',
    instructions: [
      'Đứng gần tường hoặc thành ghế để có điểm tựa an toàn khi cần.',
      'Nâng chân lành lên khỏi mặt đất, dồn toàn bộ trọng lượng lên chân phẫu thuật.',
      'Khớp gối chân mổ hơi chùng nhẹ 5-10° (không khóa cứng gối).',
      'Giữ thăng bằng trong 30 giây, mắt nhìn thẳng vào một điểm cố định phía trước.',
    ],
    medicalSource: 'Emory Sports Medicine ACL Return to Sport',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 7 (ACL/Cắt sụn) • Tuần 8 (Khâu sụn chêm)',
    vietnameseName: 'Đứng thăng bằng một chân',
    targetSets: 3,
    targetReps: 3,
    holdSec: 30,
    restSec: 15,
  },
  {
    id: 'ex-step-ups',
    name: 'Bước lên bục thấp có kiểm soát (10-15cm)',
    englishName: 'Controlled Step-Ups',
    phase: 3,
    minWeek: 7,
    minWeekBySurgery: {
      ACL_ONLY: 7,
      ACL_MENISCUS_TRIM: 7,
      ACL_MENISCUS_REPAIR: 9,
    },
    holdSeconds: 3,
    restSeconds: 3,
    reps: 10,
    sets: 3,
    frequencyPerDay: 2,
    targetGoal: 'Phục hồi lực đẩy đùi và chuẩn bị cho sinh hoạt leo cầu thang',
    instructions: [
      'Đứng trước một bục vững chắc cao từ 10 - 15cm.',
      'Đặt toàn bộ bàn chân phẫu thuật lên giữa bục.',
      'Ấn gót chân mổ xuống bục để nâng cơ thể lên thẳng đứng, chân lành chạm nhẹ mép bục.',
      'Từ từ bước lùi hạ chân lành xuống đất trong 3 giây (kiểm soát gối không sụp vào trong).',
    ],
    medicalSource: 'Mass General Sports Rehabilitation',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 7 (ACL/Cắt sụn) • Tuần 9 (Khâu sụn chêm)',
    vietnameseName: 'Bước lên bục thấp có kiểm soát',
    targetSets: 3,
    targetReps: 10,
    holdSec: 3,
    restSec: 3,
  },
  {
    id: 'ex-straight-line-jogging',
    name: 'Chạy bộ đường thẳng ngắt quãng (Jogging)',
    englishName: 'Interval Straight-Line Jogging',
    phase: 4,
    minWeek: 13,
    minWeekBySurgery: {
      ACL_ONLY: 13,
      ACL_MENISCUS_TRIM: 13,
      ACL_MENISCUS_REPAIR: 16,
    },
    holdSeconds: 60,
    restSeconds: 60,
    reps: 8,
    sets: 1,
    frequencyPerDay: 1,
    targetGoal: 'Tái lập phản xạ chịu tải động và sức bền cơ đùi chuẩn bị trở lại thể thao',
    instructions: [
      'Thực hiện trên máy chạy bộ hoặc mặt sân bằng phẳng hoàn toàn.',
      'Khởi động kỹ khớp gối và cơ đùi ít nhất 10 phút.',
      'Chạy chậm đường thẳng nhịp nhàng 1 phút (tốc độ 6-8 km/h), sau đó đi bộ 1 phút.',
      'Lặp lại 8-10 chu kỳ. Tuyệt đối không xoay người hoặc đổi hướng đột ngột.',
    ],
    contraindications: 'Dừng chạy nếu có phản ứng sưng gối hoặc đau nhói khớp. Chỉ bắt đầu khi sức cơ đùi đạt ≥ 80% chân lành.',
    medicalSource: 'Delaware-Oslo ACL Cohort Study Guidelines',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    startTiming: 'Tuần 13–14 (ACL) • Tuần 16 (Khâu sụn chêm)',
    vietnameseName: 'Chạy bộ đường thẳng ngắt quãng (Jogging)',
    targetSets: 1,
    targetReps: 8,
    holdSec: 60,
    restSec: 60,
  },
  {
    id: 'ex-agility-ladder',
    name: 'Thang dây linh hoạt cơ bản (Tiến - Lùi)',
    englishName: 'Agility Ladder Forward-Backward',
    phase: 4,
    minWeek: 16,
    minWeekBySurgery: {
      ACL_ONLY: 16,
      ACL_MENISCUS_TRIM: 16,
      ACL_MENISCUS_REPAIR: 18,
    },
    holdSeconds: 30,
    restSeconds: 30,
    reps: 5,
    sets: 3,
    frequencyPerDay: 1,
    targetGoal: 'Tăng tốc độ điều hợp thần kinh cơ và độ nhạy bén bàn chân',
    instructions: [
      'Trải thang dây trên mặt phẳng vững chắc.',
      'Di chuyển bước chân nhanh tiến và lùi qua từng ô thang.',
      'Tiếp đất êm ái bằng nửa trước bàn chân, đầu gối luôn hơi chùng.',
    ],
    medicalSource: 'FIFA 11+ Knee Injury Prevention',
    allowedSurgeries: ['ACL_ONLY', 'ACL_MENISCUS_REPAIR', 'ACL_MENISCUS_TRIM'],
    excludedAgeGroups: ['OVER_45'],
    startTiming: 'Tuần 16+ (Sau khi đã chạy thẳng ổn định)',
    vietnameseName: 'Thang dây linh hoạt cơ bản',
    targetSets: 3,
    targetReps: 5,
    holdSec: 30,
    restSec: 30,
  },
];

export const AGE_GROUP_DETAILS: Record<AgeGroup, { label: string; shortLabel: string; clinicalNote: string }> = {
  UNDER_30: {
    label: "Dưới 30 tuổi (Vận động viên / Người trẻ)",
    shortLabel: "< 30 tuổi",
    clinicalNote: "Mật độ xương và khả năng phục hồi cơ bắp nhanh; mục tiêu hồi phục thể lực cường độ cao và trở lại thể thao đối kháng."
  },
  AGE_31_45: {
    label: "31 - 45 tuổi (Người đi làm / Thể thao phong trào)",
    shortLabel: "31 - 45 tuổi",
    clinicalNote: "Tốc độ liền gân tiêu chuẩn; cần chú trọng cân bằng sức mạnh gân hamstring/quad và độ bền khớp."
  },
  OVER_45: {
    label: "Trên 45 tuổi (Trung niên & Cao tuổi)",
    shortLabel: "> 45 tuổi",
    clinicalNote: "Ưu tiên bảo tồn sụn khớp, kéo dài thời gian thích nghi chịu lực, loại bỏ các bài tập va đập dội lực cao."
  }
};

export const SURGERY_DETAILS: Record<SurgeryType, { label: string; shortLabel: string; description: string; riskNote: string }> = {
  ACL_ONLY: {
    label: "Tái tạo dây chằng chéo trước đơn thuần (ACL Only)",
    shortLabel: "Tái tạo ACL đơn thuần",
    description: "Phẫu thuật tái tạo ACL bằng gân tự thân (gân bánh chè hoặc gân hamstring) không can thiệp sụn chêm.",
    riskNote: "Tập trung lấy lại duỗi thẳng 0° sớm, tập gồng cơ đùi và kiểm soát sưng nề."
  },
  ACL_MENISCUS_REPAIR: {
    label: "Tái tạo ACL + Khâu bảo tồn sụn chêm (Meniscus Repair)",
    shortLabel: "ACL + Khâu sụn chêm",
    description: "Phẫu thuật tái tạo ACL kết hợp khâu phục hồi rách sụn chêm. Mối khâu sụn chêm rất mỏng manh cần thời gian liền xương sụn.",
    riskNote: "CỰC KỲ QUAN TRỌNG: 6 tuần đầu tuyệt đối KHÔNG gập gối quá 90° và KHÔNG chống chân tì trọng lượng (NWB) để tránh làm bục mũi khâu sụn chêm!"
  },
  ACL_MENISCUS_TRIM: {
    label: "Tái tạo ACL + Cắt lọc một phần sụn chêm (Meniscectomy/Trim)",
    shortLabel: "ACL + Cắt sụn chêm",
    description: "Phẫu thuật tái tạo ACL kèm cắt tỉa phần sụn rách không thể khâu. Không có mối khâu sụn cần bảo vệ chịu lực.",
    riskNote: "Có thể tập chịu lực sớm hơn khâu sụn chêm theo ngưỡng đau và hướng dẫn bác sĩ."
  }
};

export function getSafeAgeGroup(ag?: any): AgeGroup {
  if (ag === 'UNDER_30' || ag === 'AGE_31_45' || ag === 'OVER_45') {
    return ag;
  }
  return 'AGE_31_45';
}

export function getSafeSurgeryType(st?: any): SurgeryType {
  if (st === 'ACL_ONLY' || st === 'ACL_MENISCUS_REPAIR' || st === 'ACL_MENISCUS_TRIM') {
    return st;
  }
  return 'ACL_MENISCUS_REPAIR';
}

export function getAgeGroupDetails(ag?: any) {
  const safe = getSafeAgeGroup(ag);
  return AGE_GROUP_DETAILS[safe] || AGE_GROUP_DETAILS.AGE_31_45;
}

export function getSurgeryDetails(st?: any) {
  const safe = getSafeSurgeryType(st);
  return SURGERY_DETAILS[safe] || SURGERY_DETAILS.ACL_MENISCUS_REPAIR;
}

export interface RehabStatus {
  currentDay: number;
  currentWeek: number;
  phase: PhaseRule;
  surgeryType: SurgeryType;
  ageGroup: AgeGroup;
  surgeryDate: string;
  allowedFlexionMax: number;
  isMeniscusRepairStrictLimit: boolean;
  weightBearingSummary: string;
  braceSummary: string;
  ageAdjustmentNote: string;
  dangerSigns: string[];
  redFlags: string[];
  milestoneCriteria: string[];
  exercises: Exercise[];
}

export function getEffectiveExercisePhase(ex: Exercise, surgeryType: SurgeryType): 1 | 2 | 3 | 4 {
  return ex.phaseBySurgery?.[surgeryType] ?? ex.phase;
}

export function getEffectiveExerciseMinWeek(ex: Exercise, surgeryType: SurgeryType): number {
  return ex.minWeekBySurgery?.[surgeryType] ?? ex.minWeek ?? 1;
}

export function isExerciseUnlockedForWeek(
  ex: Exercise,
  surgeryType: SurgeryType,
  currentWeek: number
): boolean {
  return currentWeek >= getEffectiveExerciseMinWeek(ex, surgeryType);
}

function parseLocalCalendarDate(input: string | Date): Date {
  if (input instanceof Date) {
    return isNaN(input.getTime())
      ? new Date()
      : new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }
  if (typeof input === 'string') {
    const match = input.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) {
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    }
    const parsed = new Date(input);
    if (!isNaN(parsed.getTime())) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
    }
  }
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function getRehabStatus(
  surgeryDateStr: string | Date,
  rawSurgeryType: SurgeryType = 'ACL_ONLY',
  rawAgeGroup: AgeGroup = 'AGE_31_45'
): RehabStatus {
  const surgeryType = getSafeSurgeryType(rawSurgeryType);
  const ageGroup = getSafeAgeGroup(rawAgeGroup);

  const sDate = parseLocalCalendarDate(surgeryDateStr);
  const now = new Date();
  const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // Exact calendar days since surgery (0 on surgery day, 14 = end of week 2, 15 = start of week 3)
  const diffDays = Math.max(0, Math.round((todayLocal.getTime() - sDate.getTime()) / (1000 * 60 * 60 * 24)));
  const currentWeek = diffDays <= 0 ? 1 : Math.ceil(diffDays / 7);

  // Determine current phase from PHASE_RULES
  let phaseIndex = 0;
  if (currentWeek <= 2) {
    phaseIndex = 0;
  } else if (currentWeek <= 6) {
    phaseIndex = 1;
  } else if (currentWeek <= 12) {
    phaseIndex = 2;
  } else {
    phaseIndex = 3;
  }

  const phase = PHASE_RULES[phaseIndex] || PHASE_RULES[0];
  const allowedFlexionMax = phase.maxFlexionAngle[surgeryType] ?? 90;
  const isMeniscusRepairStrictLimit = surgeryType === 'ACL_MENISCUS_REPAIR' && currentWeek <= 6;
  const weightBearingSummary = phase.weightBearingStatus[surgeryType] ?? 'Chống nạng tập đi';
  const braceSummary = phase.braceRule[surgeryType] ?? 'Đeo nẹp 0°';
  const redFlags = phase.redFlags || [];
  const milestoneCriteria = phase.milestoneCriteria || [];
  const ageDetail = getAgeGroupDetails(ageGroup);
  const ageAdjustmentNote = ageDetail.clinicalNote;

  // Filter exercises relevant to this phase, surgery type, unlocked week, and age group
  const matchedExercises = REHAB_EXERCISES.filter(
    (ex) =>
      getEffectiveExercisePhase(ex, surgeryType) === phase.phase &&
      ex.allowedSurgeries.includes(surgeryType) &&
      isExerciseUnlockedForWeek(ex, surgeryType, currentWeek) &&
      (!ex.excludedAgeGroups || !ex.excludedAgeGroups.includes(ageGroup))
  );

  // Fallback within the same phase & surgery (earliest week) if none matched yet
  const exercises =
    matchedExercises.length > 0
      ? matchedExercises
      : REHAB_EXERCISES.filter(
          (ex) =>
            getEffectiveExercisePhase(ex, surgeryType) === phase.phase &&
            ex.allowedSurgeries.includes(surgeryType)
        ).slice(0, 3);

  return {
    currentDay: diffDays,
    currentWeek,
    phase,
    surgeryType,
    ageGroup,
    surgeryDate: typeof surgeryDateStr === 'string' ? surgeryDateStr : `${sDate.getFullYear()}-${String(sDate.getMonth() + 1).padStart(2, '0')}-${String(sDate.getDate()).padStart(2, '0')}`,
    allowedFlexionMax,
    isMeniscusRepairStrictLimit,
    weightBearingSummary,
    braceSummary,
    ageAdjustmentNote,
    dangerSigns: redFlags,
    redFlags,
    milestoneCriteria,
    exercises,
  };
}
