/**
 * Konfigurasi Utama Aplikasi Tes Sumatif
 * Mendukung perubahan dinamis Identitas Sekolah, Guru, & Kepala Sekolah melalui Panel Guru
 */

export interface SchoolIdentityConfig {
  PEMERINTAH_DAERAH: string;
  DINAS: string;
  SEKOLAH: string;
  ALAMAT_SEKOLAH: string;
  KOTA: string;
  TAHUN_AJARAN: string;
  KELAS: string;
  MATA_PELAJARAN: string;
  MATERI: string;
  GURU: string;
  NIP_GURU: string;
  KEPALA_SEKOLAH: string;
  NIP_KEPALA_SEKOLAH: string;
  KKTP: number;
}

export const DEFAULT_SCHOOL_IDENTITY: SchoolIdentityConfig = {
  PEMERINTAH_DAERAH: "PEMERINTAH KABUPATEN JEMBRANA",
  DINAS: "DINAS PENDIDIKAN KEPEMUDAAN DAN OLAHRAGA",
  SEKOLAH: "SEKOLAH DASAR",
  ALAMAT_SEKOLAH: "Jembrana",
  KOTA: "Jembrana",
  TAHUN_AJARAN: "2025/2026",
  KELAS: "VI",
  MATA_PELAJARAN: "PENDIDIKAN AGAMA ISLAM",
  MATERI: "Halal dan Haram",
  GURU: "........................................",
  NIP_GURU: "........................................",
  KEPALA_SEKOLAH: "........................................",
  NIP_KEPALA_SEKOLAH: "........................................",
  KKTP: 70,
};

const STORAGE_SCHOOL_IDENTITY_KEY = 'sd3_school_identity_v1';
export const SCHOOL_IDENTITY_UPDATED_EVENT = 'sd3_school_identity_updated';

export function getSchoolIdentity(): SchoolIdentityConfig {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = localStorage.getItem(STORAGE_SCHOOL_IDENTITY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          const migratedMateri =
            !parsed.MATERI || parsed.MATERI === 'Aku Cinta Sesama'
              ? DEFAULT_SCHOOL_IDENTITY.MATERI
              : parsed.MATERI;
          return {
            ...DEFAULT_SCHOOL_IDENTITY,
            ...parsed,
            MATERI: migratedMateri,
            KKTP: Number(parsed.KKTP) > 0 ? Number(parsed.KKTP) : DEFAULT_SCHOOL_IDENTITY.KKTP,
          };
        }
      }
    }
  } catch {
    // Fallback ke default
  }
  return { ...DEFAULT_SCHOOL_IDENTITY };
}

export function saveSchoolIdentity(next: Partial<SchoolIdentityConfig>): SchoolIdentityConfig {
  const merged: SchoolIdentityConfig = {
    ...getSchoolIdentity(),
    ...next,
    KKTP: Number(next.KKTP ?? getSchoolIdentity().KKTP) || DEFAULT_SCHOOL_IDENTITY.KKTP,
  };
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_SCHOOL_IDENTITY_KEY, JSON.stringify(merged));
      window.dispatchEvent(new CustomEvent(SCHOOL_IDENTITY_UPDATED_EVENT, { detail: merged }));
    }
  } catch (err) {
    console.warn('Gagal menyimpan identitas sekolah ke localStorage:', err);
  }
  return merged;
}

export function resetSchoolIdentity(): SchoolIdentityConfig {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(STORAGE_SCHOOL_IDENTITY_KEY);
      window.dispatchEvent(
        new CustomEvent(SCHOOL_IDENTITY_UPDATED_EVENT, { detail: { ...DEFAULT_SCHOOL_IDENTITY } })
      );
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_SCHOOL_IDENTITY };
}

export const CONFIG = {
  get PEMERINTAH_DAERAH(): string {
    return getSchoolIdentity().PEMERINTAH_DAERAH;
  },
  get DINAS(): string {
    return getSchoolIdentity().DINAS;
  },
  get SEKOLAH(): string {
    return getSchoolIdentity().SEKOLAH;
  },
  get ALAMAT_SEKOLAH(): string {
    return getSchoolIdentity().ALAMAT_SEKOLAH;
  },
  get KOTA(): string {
    return getSchoolIdentity().KOTA;
  },
  get TAHUN_AJARAN(): string {
    return getSchoolIdentity().TAHUN_AJARAN;
  },
  get KELAS(): string {
    return getSchoolIdentity().KELAS;
  },
  get MATA_PELAJARAN(): string {
    return getSchoolIdentity().MATA_PELAJARAN;
  },
  get MATERI(): string {
    return getSchoolIdentity().MATERI;
  },
  get GURU(): string {
    return getSchoolIdentity().GURU;
  },
  get NIP_GURU(): string {
    return getSchoolIdentity().NIP_GURU;
  },
  get KEPALA_SEKOLAH(): string {
    return getSchoolIdentity().KEPALA_SEKOLAH;
  },
  get NIP_KEPALA_SEKOLAH(): string {
    return getSchoolIdentity().NIP_KEPALA_SEKOLAH;
  },
  get KKTP(): number {
    return getSchoolIdentity().KKTP;
  },

  ADMIN_PASSWORD: "GURUADMIN",

  // Endpoint Google Apps Script Web App utama bawaan aplikasi
  GOOGLE_APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxBfy-KSSG6JnrMPJjus6BYZRCDFtwLBe6gQ_X-6HkvvscwxOF3rdrTbNcc7s1NiooN0g/exec",
};
