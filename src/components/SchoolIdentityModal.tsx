import React, { useState, useEffect } from 'react';
import {
  SchoolIdentityConfig,
  DEFAULT_SCHOOL_IDENTITY,
  getSchoolIdentity,
  saveSchoolIdentity,
  resetSchoolIdentity,
} from '../config';
import {
  School,
  UserCheck,
  BookOpen,
  Save,
  RotateCcw,
  CheckCircle2,
  X,
  FileText,
} from 'lucide-react';

interface SchoolIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: (identity: SchoolIdentityConfig) => void;
}

export const SchoolIdentityModal: React.FC<SchoolIdentityModalProps> = ({
  isOpen,
  onClose,
  onSaved,
}) => {
  const [form, setForm] = useState<SchoolIdentityConfig>(() => getSchoolIdentity());
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(getSchoolIdentity());
      setSaveSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const updateField = <K extends keyof SchoolIdentityConfig>(
    key: K,
    value: SchoolIdentityConfig[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaveSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: SchoolIdentityConfig = {
      ...form,
      PEMERINTAH_DAERAH: form.PEMERINTAH_DAERAH.trim() || DEFAULT_SCHOOL_IDENTITY.PEMERINTAH_DAERAH,
      DINAS: form.DINAS.trim() || DEFAULT_SCHOOL_IDENTITY.DINAS,
      SEKOLAH: form.SEKOLAH.trim() || DEFAULT_SCHOOL_IDENTITY.SEKOLAH,
      ALAMAT_SEKOLAH: form.ALAMAT_SEKOLAH.trim() || DEFAULT_SCHOOL_IDENTITY.ALAMAT_SEKOLAH,
      KOTA: form.KOTA.trim() || DEFAULT_SCHOOL_IDENTITY.KOTA,
      TAHUN_AJARAN: form.TAHUN_AJARAN.trim() || DEFAULT_SCHOOL_IDENTITY.TAHUN_AJARAN,
      KELAS: form.KELAS.trim() || DEFAULT_SCHOOL_IDENTITY.KELAS,
      MATA_PELAJARAN: form.MATA_PELAJARAN.trim() || DEFAULT_SCHOOL_IDENTITY.MATA_PELAJARAN,
      MATERI: form.MATERI.trim() || DEFAULT_SCHOOL_IDENTITY.MATERI,
      GURU: form.GURU.trim() || DEFAULT_SCHOOL_IDENTITY.GURU,
      NIP_GURU: form.NIP_GURU.trim() || DEFAULT_SCHOOL_IDENTITY.NIP_GURU,
      KEPALA_SEKOLAH: form.KEPALA_SEKOLAH.trim() || DEFAULT_SCHOOL_IDENTITY.KEPALA_SEKOLAH,
      NIP_KEPALA_SEKOLAH: form.NIP_KEPALA_SEKOLAH.trim() || DEFAULT_SCHOOL_IDENTITY.NIP_KEPALA_SEKOLAH,
      KKTP: Math.min(100, Math.max(1, Number(form.KKTP) || DEFAULT_SCHOOL_IDENTITY.KKTP)),
    };
    const saved = saveSchoolIdentity(cleaned);
    setForm(saved);
    setSaveSuccess(true);
    onSaved?.(saved);
  };

  const handleReset = () => {
    const def = resetSchoolIdentity();
    setForm(def);
    setSaveSuccess(true);
    onSaved?.(def);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <School className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Pengaturan Nama Sekolah &amp; Identitas
              </h3>
              <p className="text-xs text-slate-500">
                Otomatis diterapkan pada tampilan aplikasi, kop surat PDF, dan tanda tangan laporan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Scrollable */}
        <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5 space-y-6">
          {/* Preview Kop Surat */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>Pratinjau Kop Surat Dokumen PDF</span>
            </div>
            <p className="text-xs font-bold text-slate-800 uppercase">
              {form.PEMERINTAH_DAERAH || 'PEMERINTAH KABUPATEN/KOTA'}
            </p>
            <p className="text-[11px] font-bold text-slate-700 uppercase">
              {form.DINAS || 'DINAS PENDIDIKAN'}
            </p>
            <p className="text-sm font-black text-slate-900 uppercase">
              {form.SEKOLAH || 'NAMA SEKOLAH'}
            </p>
            <p className="text-[11px] text-slate-500">
              {form.ALAMAT_SEKOLAH || 'Alamat Sekolah'}
            </p>
          </div>

          {/* Bagian 1: Identitas Sekolah & Instansi */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <School className="w-4 h-4 text-blue-600" />
              <span>1. Identitas Sekolah &amp; Kop Instansi</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  value={form.SEKOLAH}
                  onChange={(e) => updateField('SEKOLAH', e.target.value)}
                  placeholder="Contoh: SD NEGERI 1 NEGARA"
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pemerintah Daerah / Yayasan (Baris 1 Kop)
                </label>
                <input
                  type="text"
                  value={form.PEMERINTAH_DAERAH}
                  onChange={(e) => updateField('PEMERINTAH_DAERAH', e.target.value)}
                  placeholder="Contoh: PEMERINTAH KABUPATEN JEMBRANA"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Dinas / Instansi Naungan (Baris 2 Kop)
                </label>
                <input
                  type="text"
                  value={form.DINAS}
                  onChange={(e) => updateField('DINAS', e.target.value)}
                  placeholder="Contoh: DINAS PENDIDIKAN KEPEMUDAAN DAN OLAHRAGA"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Alamat Sekolah
                </label>
                <input
                  type="text"
                  value={form.ALAMAT_SEKOLAH}
                  onChange={(e) => updateField('ALAMAT_SEKOLAH', e.target.value)}
                  placeholder="Contoh: Jl. Ngurah Rai No. 12, Jembrana"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kota / Kabupaten (Tanggal Tanda Tangan)
                </label>
                <input
                  type="text"
                  value={form.KOTA}
                  onChange={(e) => updateField('KOTA', e.target.value)}
                  placeholder="Contoh: Jembrana"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Bagian 2: Identitas Guru & Kepala Sekolah */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>2. Identitas Guru &amp; Kepala Sekolah</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Guru Kelas / Mata Pelajaran
                </label>
                <input
                  type="text"
                  value={form.GURU}
                  onChange={(e) => updateField('GURU', e.target.value)}
                  placeholder="Nama lengkap beserta gelar"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  NIP Guru
                </label>
                <input
                  type="text"
                  value={form.NIP_GURU}
                  onChange={(e) => updateField('NIP_GURU', e.target.value)}
                  placeholder="Contoh: 19850101 201001 1 001 atau -"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={form.KEPALA_SEKOLAH}
                  onChange={(e) => updateField('KEPALA_SEKOLAH', e.target.value)}
                  placeholder="Nama lengkap beserta gelar"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  NIP Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={form.NIP_KEPALA_SEKOLAH}
                  onChange={(e) => updateField('NIP_KEPALA_SEKOLAH', e.target.value)}
                  placeholder="Contoh: 19780512 200501 1 002 atau -"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Bagian 3: Identitas Pembelajaran & Ujian */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>3. Identitas Kelas, Mata Pelajaran &amp; KKTP</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kelas
                </label>
                <input
                  type="text"
                  value={form.KELAS}
                  onChange={(e) => updateField('KELAS', e.target.value)}
                  placeholder="Contoh: VI"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mata Pelajaran
                </label>
                <input
                  type="text"
                  value={form.MATA_PELAJARAN}
                  onChange={(e) => updateField('MATA_PELAJARAN', e.target.value)}
                  placeholder="Contoh: MATEMATIKA"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  KKTP / KKM (0–100)
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={form.KKTP}
                  onChange={(e) => updateField('KKTP', Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Materi Pokok / Nama Asesmen
                </label>
                <input
                  type="text"
                  value={form.MATERI}
                  onChange={(e) => updateField('MATERI', e.target.value)}
                  placeholder="Contoh: TKA (Tes Kemampuan Akademik)"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tahun Ajaran
                </label>
                <input
                  type="text"
                  value={form.TAHUN_AJARAN}
                  onChange={(e) => updateField('TAHUN_AJARAN', e.target.value)}
                  placeholder="Contoh: 2025/2026"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>
            </div>
          </div>

          {saveSuccess && (
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-150">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Nama sekolah dan identitas berhasil disimpan! Seluruh tampilan aplikasi dan dokumen PDF telah diperbarui.
              </span>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Default</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Identitas</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
