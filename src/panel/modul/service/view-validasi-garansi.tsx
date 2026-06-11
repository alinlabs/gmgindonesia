import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BadgeCheck, 
  Search, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Calendar, 
  Building, 
  Download, 
  ShieldCheck, 
  QrCode,
  Globe,
  RefreshCw,
  Cpu
} from 'lucide-react';

interface WarrantyDetails {
  sn: string;
  productName: string;
  distributor: string;
  purchaseDate: string;
  expiryDate: string;
  claimsCount: number;
  status: 'ACTIVE' | 'EXPIRED' | 'VOIDED';
  grade: string;
}

const dbWarranty: Record<string, WarrantyDetails> = {
  'SN-009182': { sn: 'SN-009182', productName: 'Laptop ThinkPad X1 Carbon Gen 9', distributor: 'Lenovo Indonesia Official BUMN Partner', purchaseDate: '15 Jul 2024', expiryDate: '15 Jul 2027', claimsCount: 1, status: 'ACTIVE', grade: 'Category A - Elite Support' },
  'SN-991202': { sn: 'SN-991202', productName: 'Printer Epson L3210 All-in-One', distributor: 'Epson Indonesia Distributor Utama', purchaseDate: '10 Jan 2025', expiryDate: '10 Jan 2026', claimsCount: 0, status: 'ACTIVE', grade: 'Standard On-Site' },
  'SN-812030': { sn: 'SN-812030', productName: 'Laptop Asus ROG Strix G15', distributor: 'Asus Golden Partner Sinar Megah', purchaseDate: '08 Feb 2024', expiryDate: '08 Feb 2025', claimsCount: 3, status: 'VOIDED', grade: 'Void (Kena Tumpahan Air Klien)' },
  'SN-772911': { sn: 'SN-772911', productName: 'Monitor Samsung 24" Curved C24', distributor: 'Samsung Electronics Distributor Jakarta', purchaseDate: '02 Mar 2023', expiryDate: '02 Mar 2024', claimsCount: 1, status: 'EXPIRED', grade: 'Out-Of-Warranty' }
};

export function ViewValidasiGaransi() {
  const [inputSN, setInputSN] = useState('');
  const [searchedData, setSearchedData] = useState<WarrantyDetails | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!inputSN.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      const data = dbWarranty[inputSN.trim().toUpperCase()];
      setSearchedData(data || null);
      setHasSearched(true);
    }, 800);
  };

  const loadPreset = (sn: string) => {
    setInputSN(sn);
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchedData(dbWarranty[sn]);
      setHasSearched(true);
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-4 sm:space-y-6 text-sm"
      id="view-validasi-garansi"
    >
      {/* Upper header */}
      <div className="bg-white  p-4 sm:p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <BadgeCheck className="w-6 h-6 text-indigo-600" />
            Sistem Validasi & Pencairan Buku Serah Garansi
          </h2>
          <p className="text-xs text-slate-500 font-medium font-semibold">
            Mesin pencarian validitas serial number hardware purna jual. Verifikasi tanggal registrasi awal, cakupan proteksi distributor, dan status klaim.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:p-6">
        {/* Left Search input and quick presets */}
        <div className="lg:col-span-5 bg-white  p-4 sm:p-6 rounded-2xl shadow-sm space-y-5 h-fit">
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">Masukkan Serial Number Perangkat</h3>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Contoh: SN-009182, SN-812030"
                  value={inputSN}
                  onChange={(e) => setInputSN(e.target.value)}
                  className="w-full px-3.5 py-3.5 bg-slate-50  rounded-xl text-xs sm:text-sm font-mono font-bold focus:ring-1 focus:ring-indigo-500 focus:bg-white uppercase"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-4.5 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-bold font-black flex items-center justify-center gap-1 cursor-pointer"
              >
                {isSearching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                Cek SN
              </button>
            </div>
          </div>

          {/* Quick presets for demonstration */}
          <div className="space-y-2 pt-2 border-t ">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Katalog Cepat (Demo Database)</span>
            <div className="space-y-1.5">
              {Object.keys(dbWarranty).map(sn => {
                const item = dbWarranty[sn];
                return (
                  <button
                    key={sn}
                    onClick={() => loadPreset(sn)}
                    className="w-full p-2.5 bg-slate-50  rounded-xl hover:border-indigo-200 hover:bg-indigo-50/10 transition-all text-left flex justify-between items-center cursor-pointer group"
                  >
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-800 block group-hover:text-indigo-600 transition-colors uppercase">{sn}</span>
                      <span className="text-[10px] text-slate-450 text-slate-500 block leading-tight font-medium">{item.productName.substring(0, 32)}...</span>
                    </div>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                      item.status === 'ACTIVE' 
                        ? 'bg-emerald-50 text-emerald-700 ' 
                        : item.status === 'VOIDED' 
                          ? 'bg-red-50 text-red-700 ' 
                          : 'bg-slate-100 text-slate-600 '
                    }`}>
                      {item.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Output Certificates */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!hasSearched ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-slate-50  border-dashed p-10 rounded-2xl flex flex-col items-center justify-center text-center h-[340px] text-slate-400"
              >
                <QrCode className="w-16 h-16 text-slate-300 stroke-1 mb-4" />
                <span className="text-sm font-bold text-slate-600">Sertifikat Validasi Kosong</span>
                <p className="text-xs max-w-xs mt-1.5 font-medium leading-relaxed">
                  Masukkan No Seri atau pilih salah satu demo unit di panel sebelah kiri untuk memproses pencairan validasi garansi.
                </p>
              </motion.div>
            ) : searchedData === null ? (
              <motion.div
                key="notfound"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-red-50/50  p-8 rounded-2xl flex flex-col items-center justify-center text-center h-[340px] text-red-700 space-y-2"
              >
                <XCircle className="w-12 h-12 text-red-500 stroke-1" />
                <span className="text-sm font-bold">Serial Number Tidak Terdaftar!</span>
                <p className="text-xs text-red-650 max-w-sm font-medium leading-relaxed">
                  Peringatan: No Seri yang Anda masukkan tidak terdaftar dalam sirkulasi logistik BUMN resmi. Tindakan retur disarankan dibatalkan demi mitigasi kecurangan orisinalitas produk.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="found"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white  rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between"
              >
                {/* Official Certificate Style Layout */}
                <div className="p-4 sm:p-6 border-b  bg-indigo-50/25 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 sm:p-6 opacity-5">
                    <ShieldCheck className="w-32 h-32 text-indigo-600" />
                  </div>
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[9px] font-black tracking-widest text-indigo-650 text-indigo-600 uppercase block">KARTU PENJAMIN RESMI PURNA JUAL</span>
                      <h4 className="text-base text-slate-805 text-slate-800 font-extrabold leading-tight">Sertifikat Validitas Kredibilitas Hardware</h4>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-black font-mono rounded-full ${
                      searchedData.status === 'ACTIVE'
                        ? 'bg-emerald-600 text-white'
                        : searchedData.status === 'VOIDED'
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-500 text-white'
                    }`}>
                      {searchedData.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div>
                      <span className="text-[10px] text-slate-400 font-extrabold block uppercase">SERIAL NUMBER VALID</span>
                      <span className="text-sm font-mono font-black text-slate-800 uppercase">{searchedData.sn}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-extrabold block uppercase">MODEL PRODUK IT</span>
                      <span className="text-xs font-bold text-slate-800">{searchedData.productName}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold text-slate-650 text-slate-600">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-400 block font-extrabold uppercase">SALURAN RESMI DISTRIBUTOR</span>
                        <span className="text-slate-800 text-[11px] font-bold leading-snug">{searchedData.distributor}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-400 block font-extrabold uppercase">PERIODE HAK JAMINAN</span>
                        <span className="text-slate-800 text-[11px] font-bold">{searchedData.purchaseDate} - {searchedData.expiryDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl  flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-indigo-600" />
                      <span className="text-xs font-bold text-slate-705 text-slate-800">{searchedData.grade}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">Total Klaim: {searchedData.claimsCount} kali</span>
                  </div>

                  {/* Actions buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row justify-end gap-2 border-t ">
                    <button
                      onClick={() => alert(`Format PDF Sertifikat ${searchedData.sn} siap diekspor dalam sandbox.`)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold leading-normal shadow cursor-pointer transition flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      Ekspor Laporan PDF Garansi
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
