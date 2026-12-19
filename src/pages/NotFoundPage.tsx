import React from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/PublicLayout';

export const NotFoundPage: React.FC = () => {
  return (
    <PublicLayout>
      <section className="py-28 bg-slate-50 blueprint-grid-light text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF0E5] border border-[#C2410C]/40 text-[#9A3412] text-xs font-black uppercase tracking-widest">
            Hata 404
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-[#021B36]">Aradığınız Sayfa Bulunamadı</h1>
          <p className="text-slate-700 font-medium text-base leading-relaxed">
            Ziyaret etmek istediğiniz bağlantı kaldırılmış veya adresi değişmiş olabilir. Aşağıdaki
            bağlantılardan devam edebilirsiniz.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D14800] to-[#9A3412] hover:brightness-110 text-white font-black text-sm shadow-md transition"
            >
              Ana Sayfaya Dön
            </Link>
            <Link
              to="/hizmetler"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#021B36] font-bold text-sm border-2 border-slate-300 transition"
            >
              Faaliyet Alanları
            </Link>
            <Link
              to="/projeler"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#021B36] font-bold text-sm border-2 border-slate-300 transition"
            >
              Projelerimiz
            </Link>
            <Link
              to="/iletisim"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#021B36] font-bold text-sm border-2 border-slate-300 transition"
            >
              İletişim
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
