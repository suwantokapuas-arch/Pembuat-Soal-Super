import React, { useState, useRef } from 'react';
import { PRESET_LOGO_DINAS, PRESET_LOGO_SEKOLAH } from '../data/presetLogos';
import { Upload, X, Image as ImageIcon, Trash2, Check, Sparkles, Building2, School } from 'lucide-react';

interface LogoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  dinasLogoUrl?: string;
  schoolLogoUrl?: string;
  schoolName?: string;
  onSave: (dinasLogoUrl: string, schoolLogoUrl: string) => void;
}

export const LogoUploadModal: React.FC<LogoUploadModalProps> = ({
  isOpen,
  onClose,
  dinasLogoUrl = '',
  schoolLogoUrl = '',
  schoolName = 'SD NEGERI NUSANTARA',
  onSave,
}) => {
  const [dinasLogo, setDinasLogo] = useState<string>(dinasLogoUrl);
  const [schoolLogo, setSchoolLogo] = useState<string>(schoolLogoUrl);

  const dinasInputRef = useRef<HTMLInputElement>(null);
  const schoolInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setLogo: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      alert('Ukuran berkas gambar maksimal 3 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    // Save to localStorage for persistent default across app
    if (dinasLogo) {
      localStorage.setItem('app_logo_dinas', dinasLogo);
    } else {
      localStorage.removeItem('app_logo_dinas');
    }

    if (schoolLogo) {
      localStorage.setItem('app_logo_sekolah', schoolLogo);
    } else {
      localStorage.removeItem('app_logo_sekolah');
    }

    onSave(dinasLogo, schoolLogo);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white border-2 border-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] my-8 relative space-y-6">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-900">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
                Pengaturan Logo Kop Soal
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Unggah Logo Dinas (Kiri) dan Logo Sekolah (Kanan) untuk Lembar Ujian
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hidden File Inputs */}
        <input
          ref={dinasInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileUpload(e, setDinasLogo)}
        />
        <input
          ref={schoolInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileUpload(e, setSchoolLogo)}
        />

        {/* Logo Upload Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Card 1: Logo Dinas Pendidikan */}
          <div className="border-2 border-slate-900 rounded-2xl p-4 bg-slate-50 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-indigo-600" />
                  Logo Dinas (Sisi Kiri)
                </span>
                {dinasLogo && (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-md">
                    Terpasang
                  </span>
                )}
              </div>

              {/* Preview Box */}
              <div className="h-32 border-2 border-dashed border-slate-300 rounded-xl bg-white flex flex-col items-center justify-center p-2 relative group overflow-hidden">
                {dinasLogo ? (
                  <>
                    <img
                      src={dinasLogo}
                      alt="Logo Dinas"
                      className="max-h-24 max-w-full object-contain"
                    />
                    <button
                      onClick={() => setDinasLogo('')}
                      className="absolute top-2 right-2 bg-rose-500 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow"
                      title="Hapus Logo Dinas"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className="text-center space-y-1 text-slate-400">
                    <Upload className="w-6 h-6 mx-auto text-slate-300" />
                    <p className="text-xs font-semibold">Belum Ada Logo</p>
                    <p className="text-[10px]">PNG / JPG (Maks. 3MB)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-1.5 pt-2">
              <button
                onClick={() => dinasInputRef.current?.click()}
                className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{dinasLogo ? 'Ganti Logo Dinas' : 'Unggah Logo Dinas'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setDinasLogo(PRESET_LOGO_DINAS)}
                  className="flex-1 py-1.5 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition"
                >
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  <span>Logo Preset Tut Wuri</span>
                </button>
                {dinasLogo && (
                  <button
                    onClick={() => setDinasLogo('')}
                    className="py-1.5 px-2 bg-slate-200 hover:bg-rose-100 hover:text-rose-700 text-slate-600 rounded-lg text-[11px] font-semibold transition"
                    title="Kosongkan Logo"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: Logo Sekolah */}
          <div className="border-2 border-slate-900 rounded-2xl p-4 bg-slate-50 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
                  <School className="w-4 h-4 text-emerald-600" />
                  Logo Sekolah (Sisi Kanan)
                </span>
                {schoolLogo && (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-md">
                    Terpasang
                  </span>
                )}
              </div>

              {/* Preview Box */}
              <div className="h-32 border-2 border-dashed border-slate-300 rounded-xl bg-white flex flex-col items-center justify-center p-2 relative group overflow-hidden">
                {schoolLogo ? (
                  <>
                    <img
                      src={schoolLogo}
                      alt="Logo Sekolah"
                      className="max-h-24 max-w-full object-contain"
                    />
                    <button
                      onClick={() => setSchoolLogo('')}
                      className="absolute top-2 right-2 bg-rose-500 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow"
                      title="Hapus Logo Sekolah"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className="text-center space-y-1 text-slate-400">
                    <Upload className="w-6 h-6 mx-auto text-slate-300" />
                    <p className="text-xs font-semibold">Belum Ada Logo</p>
                    <p className="text-[10px]">PNG / JPG (Maks. 3MB)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-1.5 pt-2">
              <button
                onClick={() => schoolInputRef.current?.click()}
                className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{schoolLogo ? 'Ganti Logo Sekolah' : 'Unggah Logo Sekolah'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSchoolLogo(PRESET_LOGO_SEKOLAH)}
                  className="flex-1 py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition"
                >
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                  <span>Logo Preset SD</span>
                </button>
                {schoolLogo && (
                  <button
                    onClick={() => setSchoolLogo('')}
                    className="py-1.5 px-2 bg-slate-200 hover:bg-rose-100 hover:text-rose-700 text-slate-600 rounded-lg text-[11px] font-semibold transition"
                    title="Kosongkan Logo"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Live Preview Kop Soal */}
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-amber-50/50 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
            Pratinjau Kop Lembar Soal:
          </span>
          <div className="bg-white border border-slate-300 rounded-xl p-3">
            <div className="flex items-center justify-between gap-3 border-b-2 border-double border-slate-900 pb-3">
              
              {/* Left Logo */}
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center">
                {dinasLogo ? (
                  <img src={dinasLogo} alt="Logo Dinas" className="max-w-full max-h-full object-contain" />
                ) : (
                  <div className="w-10 h-10 border border-dashed border-slate-300 rounded flex items-center justify-center text-[9px] text-slate-400">
                    Kiri
                  </div>
                )}
              </div>

              {/* Center Kop Text */}
              <div className="text-center flex-1">
                <p className="text-[9px] font-bold uppercase text-slate-800">
                  PEMERINTAH KABUPATEN / KOTA DINAS PENDIDIKAN
                </p>
                <p className="text-xs font-black uppercase text-slate-950">
                  {schoolName || 'SD NEGERI NUSANTARA'}
                </p>
                <p className="text-[8px] font-semibold text-slate-600 uppercase">
                  ASESMEN SUMATIF KURIKULUM MERDEKA
                </p>
              </div>

              {/* Right Logo */}
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center">
                {schoolLogo ? (
                  <img src={schoolLogo} alt="Logo Sekolah" className="max-w-full max-h-full object-contain" />
                ) : (
                  <div className="w-10 h-10 border border-dashed border-slate-300 rounded flex items-center justify-center text-[9px] text-slate-400">
                    Kanan
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition border border-slate-300"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 transition"
          >
            <Check className="w-4 h-4" />
            <span>Simpan Logo & Terapkan</span>
          </button>
        </div>

      </div>
    </div>
  );
};
