import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Book, 
  Search, 
  Terminal, 
  Cpu, 
  AlertTriangle, 
  HeartPulse, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Clock
} from 'lucide-react';

interface TroubleGuide {
  id: string;
  title: string;
  category: 'Laptops' | 'Printers' | 'Monitors' | 'Servers';
  symptom: string;
  cause: string;
  solution: string[];
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  author: string;
}

const initialGuides: TroubleGuide[] = [
  {
    id: 'KBD-009',
    title: 'Sirkuit Motherboard Lenovo ThinkPad X1 Karawang Retak',
    category: 'Laptops',
    symptom: 'Mati total tiba-tiba setelah getaran sasis logistik truk atau pengisian daya voltase tidak stabil.',
    cause: 'Retak mikro pada pin chip PWM sirkuit suplai utama akibat fluktuasi suhu dan kelelahan timah solder timpur.',
    solution: [
      'Gunakan blower udara panas di temperatur 320°C untuk memanaskan ulang area PWN chip.',
      'Ganti kapasitor penyaring filter daya C94 dengan kapasitor keramik bermutu tinggi.',
      'Lakukan pengujian jembatan sirkuit dengan multi-meter digital pada titik TP_34.'
    ],
    severity: 'HIGH',
    author: 'Hendra Setiawan'
  },
  {
    id: 'PRN-412',
    title: 'Paper Jam & Head Buntu Massal Printer Epson L3210',
    category: 'Printers',
    symptom: 'Lampu indikator merah berkedip terus menerus dengan suara rel penggerak bergertar keras.',
    cause: 'Sensor fotosel pendeteksi kertas tertutup partikel debu kertas sisa atau selongsong mekanis gir patah.',
    solution: [
      'Bersihkan sensor fotosel sirkular gerbang belakang dengan cairan alkohol 99%.',
      'Atur ulang per roda gigi silinder pengumpan utama agar sejajar dengan bantalan karet.',
      'Lakukan sirkulasi cuci nozzle head tumpukan tinta lewat injeksi vacuum pump manual.'
    ],
    severity: 'MEDIUM',
    author: 'Rizky'
  },
  {
    id: 'SRV-801',
    title: 'Kernel Panic & RAM Buntu Server Node Rantai Suplai',
    category: 'Servers',
    symptom: 'Sistem error fatal hang dan restart otomatis di puncak beban kerja pukul 12 siang.',
    cause: 'Konsumsi memori membengkak akibat kebocoran kode (memory leak) database logistik K8s API.',
    solution: [
      'Jalankan alat diagnostik Memtest86+ selama 2 siklus penuh saat modul idle.',
      'Setel ulang batas cgroups memory container pool di level maksimal 85%.',
      'Implementasikan penjadwal garbage collector cron job sirkuler sisa cache.'
    ],
    severity: 'HIGH',
    author: 'Soni Gunawan'
  },
  {
    id: 'MON-203',
    title: 'Kedip Backlight Kedaluwarsa Monitor Samsung 24"',
    category: 'Monitors',
    symptom: 'Layar meredup tiba-tiba atau berkedip garis halus di sisi bawah bodi.',
    cause: 'Keausan dioda LED baris tepi bawah akibat voltase adaptor eksternal tidak seimbang.',
    solution: [
      'Ukur output daya adaptor, pastikan stabil di tegangan 14.0V murni.',
      'Ganti modul inverter kontroler LED dengan kode part TM_V09.',
      'Atur tingkat kecerahan default pabrik tidak melebihi 75% nilai maksimum.'
    ],
    severity: 'LOW',
    author: 'Hendra Setiawan'
  }
];

export function ViewMemoriKritis() {
  const [guides, setGuides] = useState<TroubleGuide[]>(initialGuides);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [openGuideId, setOpenGuideId] = useState<string | null>('KBD-009');

  const filtered = guides.filter(guide => {
    const matchSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      guide.symptom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      guide.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCat === 'ALL' || guide.category === selectedCat;
    return matchSearch && matchCat;
  });

  const toggleGuide = (id: string) => {
    setOpenGuideId(openGuideId === id ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-4 sm:space-y-6 text-sm"
      id="view-memori-kritis"
    >
      {/* Header and description */}
      <div className="bg-white  p-4 sm:p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-700 tracking-tight flex items-center gap-2">
            <Book className="w-6 h-6 text-indigo-600" />
            Memori Permasalahan Kendala Kritis Hardware & Software
          </h2>
          <p className="text-xs text-slate-500 font-medium font-semibold">
            Katalog dokumentasi solusi penanganan cacat hardware, sirkuit retak mati total, sensor fotosel kotor, dan kernel panic server BUMN.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:p-6">
        {/* Left Search / Category filters */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white  p-4 sm:p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-indigo-600" />
              Saring Cari Masalah
            </h3>

            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-450 text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Cari kata kunci, kode..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50  rounded-lg text-xs focus:ring-1 focus:ring-indigo-500 focus:bg-white"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-semibold text-slate-400 uppercase block">Kategori Perangkat</span>
              {['ALL', 'Laptops', 'Printers', 'Servers', 'Monitors'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`w-full py-2 px-3 text-left rounded-lg text-xs font-bold transition flex justify-between items-center cursor-pointer ${
                    selectedCat === cat 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{cat === 'ALL' ? 'Semua Gabungan' : cat}</span>
                  <span className={`text-[9px] font-mono p-0.5 px-1.5 rounded-full ${
                    selectedCat === cat ? 'bg-indigo-650 bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {cat === 'ALL' 
                      ? guides.length 
                      : guides.filter(g => g.category === cat).length
                    }
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold font-mono tracking-wider text-slate-300">DIAGNOSTIK KEMATANGAN</span>
            </div>
            <p className="text-[10.5px] text-slate-400 leading-relaxed font-semibold">
              Kompilasi panduan disusun oleh tim teknisi bersertifikasi A+ dan diuji klinis di laboratorium instrumen korporasi IT.
            </p>
          </div>
        </div>

        {/* Right Accordion List */}
        <div className="lg:col-span-8 bg-white  p-4 sm:p-6 rounded-2xl shadow-sm space-y-4">
          <div className="border-b  pb-3 flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Hasil Berkas Diagnis & SOP</h3>
            <span className="text-xs font-bold text-indigo-600 font-mono">{filtered.length} Panduan Ditemukan</span>
          </div>

          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400 font-bold">
              <AlertTriangle className="w-10 h-10 mx-auto text-amber-500 mb-2" />
              Tidak ada panduan log memori kritis untuk kueri Anda.
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((guide) => {
                const isOpen = openGuideId === guide.id;
                const severityStyles = {
                  HIGH: 'bg-red-50 text-red-700 ',
                  MEDIUM: 'bg-amber-50 text-amber-700 border-amber-100',
                  LOW: 'bg-indigo-50 text-indigo-700 '
                }[guide.severity];

                return (
                  <div 
                    key={guide.id}
                    className="rounded-xl overflow-hidden transition-all duration-350 hover:border-slate-300"
                  >
                    {/* Header trigger */}
                    <button
                      onClick={() => toggleGuide(guide.id)}
                      className="w-full p-4 text-left font-bold flex justify-between items-center gap-4 bg-slate-50/40 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[10px] text-slate-400">[{guide.id}]</span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${severityStyles}`}>
                            {guide.severity} RISK
                          </span>
                          <span className="text-[10px] text-indigo-600 font-bold">{guide.category}</span>
                        </div>
                        <h4 className="text-slate-805 text-slate-700 text-sm leading-tight font-bold">{guide.title}</h4>
                      </div>
                      {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>

                    {/* Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="border-t "
                        >
                          <div className="p-4 space-y-4 bg-white text-slate-650 text-slate-600 leading-relaxed text-xs font-semibold">
                            {/* Symptom & Cause */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-slate-50 p-3 rounded-lg ">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Gejala Klinis (Symptom)</span>
                                <p className="text-[11px] leading-relaxed pr-2 font-medium">{guide.symptom}</p>
                              </div>
                              <div className="bg-amber-50/35 p-3 rounded-lg border-amber-100">
                                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block mb-1">Akar Masalah (Root Cause)</span>
                                <p className="text-[11px] leading-relaxed pr-2 font-medium">{guide.cause}</p>
                              </div>
                            </div>

                            {/* Standard Solutions step-by-step */}
                            <div className="space-y-2">
                              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">SOP Eksekusi Reparasi Terpandu (SOP / Checklist)</span>
                              <div className="space-y-1.5">
                                {guide.solution.map((sol, idx) => (
                                  <div key={idx} className="flex items-start gap-2 bg-slate-50/50 p-2 rounded-lg ">
                                    <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">
                                      {idx + 1}
                                    </span>
                                    <p className="text-[11px] font-medium pt-0.5">{sol}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Author */}
                            <div className="pt-2 border-t  flex justify-between items-center text-[10px] text-slate-400 font-mono font-bold">
                              <span>DIFEDERASIKAN OLEH: {guide.author}</span>
                              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 2 Siklus Audit</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
