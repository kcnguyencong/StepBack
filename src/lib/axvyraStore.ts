import {
  RecoveryCase,
  Milestone,
  INITIAL_MILESTONES,
  DailyExerciseSession,
  SessionFeedback,
  ROMRecord,
  DailyRecoveryLog,
  KnowledgeArticle,
  KNOWLEDGE_ARTICLES,
  MilestoneStatus,
} from '@/data/axvyraDomain';
import { SurgeryType, getRehabStatus, SURGERY_DETAILS, getSafeSurgeryType } from '@/data/rehabProtocols';

const STORAGE_KEY = 'axvyra_v1_case';
const AUDIT_KEY = 'axvyra_v1_audit';

export function updateOrCreateCase(
  existingCase: RecoveryCase | null | undefined,
  profile: {
    name: string;
    surgeryDate: string;
    surgeryType: SurgeryType;
    surgeryLeg: 'left' | 'right';
    ageGroup?: string;
    userId?: string;
  },
  restrictions?: { weightBearing?: string; maxFlexion?: number }
): RecoveryCase {
  const rehab = getRehabStatus(profile.surgeryDate, profile.surgeryType, profile.ageGroup as any);

  const dailySessions: DailyExerciseSession[] = [
    {
      id: `session-${profile.surgeryDate}`,
      dayNumber: rehab.currentDay,
      weekNumber: rehab.currentWeek,
      title: `Buổi tập Phục hồi GĐ ${rehab.phase.phase}`,
      focus: rehab.phase.milestoneCriteria[0] || 'Kiểm soát sưng nề & Kích hoạt cơ',
      estimatedMinutes: Math.min(25, rehab.exercises.length * 4),
      exercises: rehab.exercises.map((e) => ({
        exerciseId: e.id,
        title: e.name,
        vietnameseName: e.vietnameseName || e.name,
        targetSets: e.targetSets,
        targetReps: e.targetReps,
        holdSec: e.holdSec,
        restSec: e.restSec,
        instructions: e.instructions,
        safetyNote: e.safetyWarning,
        maxFlexionAngle: e.maxFlexionAngle,
      })),
      completed: false,
    },
  ];

  // CRITICAL: Only inherit existing records if existingCase belongs to the SAME userId!
  const isSameUser =
    existingCase &&
    (!existingCase.userId || !profile.userId || existingCase.userId === profile.userId);

  if (existingCase && isSameUser) {
    return {
      ...existingCase,
      patientName: profile.name,
      surgeryDate: profile.surgeryDate,
      surgeryType: profile.surgeryType,
      surgeryLeg: profile.surgeryLeg,
      ageGroup: profile.ageGroup || existingCase.ageGroup,
      userId: profile.userId || existingCase.userId,
      currentPhase: rehab.phase.phase,
      weightBearingStatus:
        restrictions?.weightBearing || rehab.weightBearingSummary,
      braceRequirement: rehab.braceSummary,
      maxSafeFlexion:
        restrictions?.maxFlexion !== undefined
          ? restrictions.maxFlexion
          : rehab.allowedFlexionMax,
      dailySessions,
      // CRITICAL: Preserve all patient records (ROM records, daily logs, session feedbacks, milestones)
      milestones: existingCase.milestones && existingCase.milestones.length > 0 ? existingCase.milestones : INITIAL_MILESTONES,
      sessionFeedbacks: existingCase.sessionFeedbacks || [],
      romHistory: existingCase.romHistory || [],
      dailyLogs: existingCase.dailyLogs || [],
      clinicalPendingVerification: false,
    };
  }

  return {
    id: `case-${Date.now()}`,
    userId: profile.userId,
    patientName: profile.name,
    surgeryDate: profile.surgeryDate,
    surgeryType: profile.surgeryType,
    surgeryLeg: profile.surgeryLeg,
    ageGroup: profile.ageGroup,
    currentPhase: rehab.phase.phase,
    weightBearingStatus:
      restrictions?.weightBearing || rehab.weightBearingSummary,
    braceRequirement: rehab.braceSummary,
    maxSafeFlexion:
      restrictions?.maxFlexion !== undefined
        ? restrictions.maxFlexion
        : rehab.allowedFlexionMax,
    milestones: INITIAL_MILESTONES,
    dailySessions,
    sessionFeedbacks: [],
    romHistory: [],
    dailyLogs: [],
    clinicalPendingVerification: false,
  };
}

export function getOrCreateDefaultCase(
  patientName = 'Bệnh nhân',
  surgeryDate = new Date().toISOString().split('T')[0],
  surgeryType: SurgeryType = 'ACL_MENISCUS_REPAIR',
  surgeryLeg: 'left' | 'right' = 'left',
  restrictions?: { weightBearing?: string; maxFlexion?: number }
): RecoveryCase {
  const rehab = getRehabStatus(surgeryDate, surgeryType);

  const dailySessions: DailyExerciseSession[] = [
    {
      id: `session-${surgeryDate}`,
      dayNumber: rehab.currentDay,
      weekNumber: rehab.currentWeek,
      title: `Buổi tập Phục hồi GĐ ${rehab.phase.phase}`,
      focus: rehab.phase.milestoneCriteria[0] || 'Kiểm soát sưng nề & Kích hoạt cơ',
      estimatedMinutes: Math.min(25, rehab.exercises.length * 4),
      exercises: rehab.exercises.map((e) => ({
        exerciseId: e.id,
        title: e.name,
        vietnameseName: e.vietnameseName || e.name,
        targetSets: e.targetSets,
        targetReps: e.targetReps,
        holdSec: e.holdSec,
        restSec: e.restSec,
        instructions: e.instructions,
        safetyNote: e.safetyWarning,
        maxFlexionAngle: e.maxFlexionAngle,
      })),
      completed: false,
    },
  ];

  return {
    id: `case-${Date.now()}`,
    patientName,
    surgeryDate,
    surgeryType,
    surgeryLeg,
    currentPhase: rehab.phase.phase,
    weightBearingStatus:
      restrictions?.weightBearing || rehab.weightBearingSummary,
    braceRequirement: rehab.braceSummary,
    maxSafeFlexion:
      restrictions?.maxFlexion !== undefined
        ? restrictions.maxFlexion
        : rehab.allowedFlexionMax,
    milestones: INITIAL_MILESTONES,
    dailySessions,
    sessionFeedbacks: [],
    romHistory: [],
    dailyLogs: [],
    clinicalPendingVerification: false,
  };
}

export class AxvyraStore {
  static sanitizeCase(raw: any): RecoveryCase {
    const defaultCase = getOrCreateDefaultCase();
    if (!raw || typeof raw !== 'object') return defaultCase;

    const safeType = getSafeSurgeryType(raw.surgeryType);
    const safeLeg = raw.surgeryLeg === 'right' ? 'right' : 'left';

    return {
      ...defaultCase,
      ...raw,
      id: typeof raw.id === 'string' && raw.id ? raw.id : defaultCase.id,
      patientName: typeof raw.patientName === 'string' && raw.patientName ? raw.patientName : defaultCase.patientName,
      surgeryDate: typeof raw.surgeryDate === 'string' && raw.surgeryDate ? raw.surgeryDate : defaultCase.surgeryDate,
      surgeryType: safeType,
      surgeryLeg: safeLeg,
      currentPhase: typeof raw.currentPhase === 'number' ? raw.currentPhase : defaultCase.currentPhase,
      weightBearingStatus: typeof raw.weightBearingStatus === 'string' ? raw.weightBearingStatus : defaultCase.weightBearingStatus,
      braceRequirement: typeof raw.braceRequirement === 'string' ? raw.braceRequirement : defaultCase.braceRequirement,
      maxSafeFlexion: typeof raw.maxSafeFlexion === 'number' ? raw.maxSafeFlexion : defaultCase.maxSafeFlexion,
      dailySessions: Array.isArray(raw.dailySessions) && raw.dailySessions.length > 0 ? raw.dailySessions : defaultCase.dailySessions,
      romHistory: Array.isArray(raw.romHistory) ? raw.romHistory : [],
      milestones: Array.isArray(raw.milestones) && raw.milestones.length > 0 ? raw.milestones : defaultCase.milestones,
      sessionFeedbacks: Array.isArray(raw.sessionFeedbacks) ? raw.sessionFeedbacks : [],
      dailyLogs: Array.isArray(raw.dailyLogs) ? raw.dailyLogs : [],
    };
  }

  static getStorageKey(userId?: string): string {
    return userId ? `${STORAGE_KEY}_${userId}` : STORAGE_KEY;
  }

  static getRecoveryCase(userId?: string): RecoveryCase | null {
    if (typeof window === 'undefined') return null;
    try {
      const key = this.getStorageKey(userId);
      let data = localStorage.getItem(key);
      if (!data && userId) {
        const fallback = localStorage.getItem(STORAGE_KEY);
        if (fallback) {
          const parsedFallback = JSON.parse(fallback);
          if (parsedFallback?.userId === userId) {
            data = fallback;
          }
        }
      } else if (!data && !userId) {
        data = localStorage.getItem(STORAGE_KEY);
      }
      if (!data) return null;
      const parsed = JSON.parse(data);
      return this.sanitizeCase(parsed);
    } catch {
      return null;
    }
  }

  static getAuthHeaders(): Record<string, string> {
    if (typeof window === 'undefined') return {};
    const token = localStorage.getItem('axvyra_auth_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  static async syncWithServer(userId?: string): Promise<RecoveryCase | null> {
    if (typeof window === 'undefined') return null;
    try {
      const activeCase = this.getRecoveryCase(userId);
      const url = userId ? `/api/sync?userId=${encodeURIComponent(userId)}` : '/api/sync';
      if (!activeCase) {
        // Fetch from server if exists
        const res = await fetch(url, {
          headers: { ...this.getAuthHeaders() },
        });
        if (res.ok) {
          const json = await res.json();
          if (json.connected && json.data) {
            const sanitized = this.sanitizeCase(
              typeof json.data === 'string' ? JSON.parse(json.data) : json.data
            );
            if (userId) sanitized.userId = userId;
            this.saveRecoveryCase(sanitized, userId);
            return sanitized;
          }
        }
        return null;
      }

      // Sync activeCase to Neon server
      if (userId || activeCase.userId) {
        fetch('/api/sync', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeaders(),
          },
          body: JSON.stringify({ ...activeCase, userId: userId || activeCase.userId }),
        }).catch(() => {});
      }

      return activeCase;
    } catch {
      return this.getRecoveryCase(userId);
    }
  }

  static saveRecoveryCase(recoveryCase: RecoveryCase, userId?: string): void {
    if (typeof window === 'undefined') return;
    try {
      const targetUserId = userId || recoveryCase.userId;
      const key = this.getStorageKey(targetUserId);
      const json = JSON.stringify(recoveryCase);
      localStorage.setItem(key, json);
      if (targetUserId) {
        localStorage.setItem(STORAGE_KEY, json);
      }
      this.logAudit('UPDATE', 'RecoveryCase', recoveryCase.id, 'Cập nhật hồ sơ phục hồi');

      // Sync to Neon in background
      fetch('/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders(),
        },
        body: JSON.stringify({ ...recoveryCase, userId: targetUserId }),
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to save RecoveryCase', e);
    }
  }

  static clearUserData(userId?: string): void {
    if (typeof window === 'undefined') return;
    try {
      if (userId) {
        localStorage.removeItem(this.getStorageKey(userId));
      }
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('axvyra_auth_user');
      localStorage.removeItem('axvyra_auth_token');
      localStorage.removeItem('axvyra_profile_completed');
      localStorage.removeItem('surgeryDate');
      localStorage.removeItem('surgeryType');
      localStorage.removeItem('operatedLeg');
      localStorage.removeItem('ageGroup');

      // Clean up exercise keys
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('axvyra_exercises_') || k.startsWith('axvyra_v1_case_'))) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
    } catch {}
  }

  static completeSession(
    sessionId: string,
    feedback: { rpeScore: number; painDuringSession: number; notes: string }
  ): RecoveryCase | null {
    const activeCase = this.getRecoveryCase();
    if (!activeCase) return null;

    const sessionIndex = activeCase.dailySessions.findIndex((s) => s.id === sessionId);
    const nowIso = new Date().toISOString();

    if (sessionIndex >= 0) {
      activeCase.dailySessions[sessionIndex].completed = true;
      activeCase.dailySessions[sessionIndex].completedAt = nowIso;
    } else if (activeCase.dailySessions && activeCase.dailySessions.length > 0) {
      activeCase.dailySessions[0].completed = true;
      activeCase.dailySessions[0].completedAt = nowIso;
    } else {
      activeCase.dailySessions = [
        {
          id: sessionId,
          dayNumber: 1,
          weekNumber: 1,
          title: 'Buổi tập phục hồi hôm nay',
          focus: 'Kiểm soát sưng & Phục hồi cơ',
          estimatedMinutes: 15,
          exercises: [],
          completed: true,
          completedAt: nowIso,
        },
      ];
    }

    const sessionFeedback: SessionFeedback = {
      sessionId,
      completedAt: nowIso,
      rpeScore: feedback.rpeScore,
      painDuringSession: feedback.painDuringSession,
      notes: feedback.notes,
    };

    activeCase.sessionFeedbacks = [sessionFeedback, ...(activeCase.sessionFeedbacks || [])];
    this.saveRecoveryCase(activeCase);
    this.logAudit('COMPLETE_SESSION', 'ExerciseSession', sessionId, `RPE: ${feedback.rpeScore}`);
    return activeCase;
  }

  static quickCompleteTodaySession(feedback?: {
    rpeScore?: number;
    painDuringSession?: number;
    notes?: string;
  }): RecoveryCase | null {
    const sessionId = `ses-${Date.now()}`;
    return this.completeSession(sessionId, {
      rpeScore: feedback?.rpeScore ?? 4,
      painDuringSession: feedback?.painDuringSession ?? 2,
      notes: feedback?.notes ?? 'Tự tập phục hồi tại nhà theo phác đồ',
    });
  }

  static addROMRecord(record: Omit<ROMRecord, 'id' | 'recordedAt'>): RecoveryCase | null {
    const activeCase = this.getRecoveryCase();
    if (!activeCase) return null;

    const newROM: ROMRecord = {
      id: `rom-${Date.now()}`,
      recordedAt: new Date().toISOString(),
      ...record,
    };

    activeCase.romHistory = [newROM, ...activeCase.romHistory];
    this.saveRecoveryCase(activeCase);
    this.logAudit('RECORD_ROM', 'ROMMeasurement', newROM.id, `Flexion: ${newROM.flexionAngle}°`);
    return activeCase;
  }

  static addDailyRecoveryLog(log: Omit<DailyRecoveryLog, 'id'>): RecoveryCase | null {
    const activeCase = this.getRecoveryCase();
    if (!activeCase) return null;

    const newLog: DailyRecoveryLog = {
      id: `log-${Date.now()}`,
      ...log,
    };

    activeCase.dailyLogs = [newLog, ...activeCase.dailyLogs.filter((l) => l.date !== log.date)];
    this.saveRecoveryCase(activeCase);
    this.logAudit('ADD_LOG', 'RecoveryLog', newLog.id, `Pain: ${newLog.painScore}/10`);
    return activeCase;
  }

  static updateMilestoneStatus(
    milestoneId: string,
    newStatus: MilestoneStatus,
    notes?: string
  ): RecoveryCase | null {
    const activeCase = this.getRecoveryCase();
    if (!activeCase) return null;

    const mIdx = activeCase.milestones.findIndex((m) => m.id === milestoneId);
    if (mIdx >= 0) {
      activeCase.milestones[mIdx].status = newStatus;
      if (newStatus === 'CONFIRMED' || newStatus === 'AWAITING_ASSESSMENT') {
        activeCase.milestones[mIdx].achievedDate = new Date().toISOString().split('T')[0];
      }
      this.saveRecoveryCase(activeCase);
      this.logAudit('UPDATE_MILESTONE', 'PatientMilestone', milestoneId, `Trạng thái: ${newStatus}`);
    }
    return activeCase;
  }

  static logAudit(action: string, entityType: string, entityId: string, details?: string): void {
    if (typeof window === 'undefined') return;
    try {
      const existingStr = localStorage.getItem(AUDIT_KEY);
      const existing = existingStr ? JSON.parse(existingStr) : [];
      const entry = {
        id: `audit-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action,
        entityType,
        entityId,
        details,
      };
      localStorage.setItem(AUDIT_KEY, JSON.stringify([entry, ...existing].slice(0, 50)));
    } catch {}
  }
}
