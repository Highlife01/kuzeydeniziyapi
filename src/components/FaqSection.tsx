import React from 'react';
import { SEO_FAQS } from '../seo/seoData';

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  title = 'Sıkça Sorulan Sorular',
  subtitle = 'Kamu müteahhitliği, deprem güvenliği, hizmet bölgeleri ve teklif süreçlerimiz hakkında merak edilenler.',
}) => {
  if (SEO_FAQS.length === 0) return null;

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 bg-white border-t-2 border-slate-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF0E5] text-[#9A3412] font-extrabold text-xs uppercase tracking-wider border border-[#C2410C]/40">
            <i className="fa-solid fa-circle-question" />
            <span>Bilgi Merkezi</span>
          </div>
          <h2 id="faq-heading" className="text-2xl sm:text-4xl font-black text-[#021B36]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-medium max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {SEO_FAQS.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-2xl border-2 border-slate-300 bg-slate-50 open:bg-white open:border-[#C2410C] open:shadow-md transition"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-extrabold text-sm sm:text-base text-[#021B36]">
                <span>{item.q}</span>
                <i className="fa-solid fa-chevron-down text-xs text-[#9A3412] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-5 pt-4 text-sm text-slate-800 font-medium leading-relaxed border-t border-slate-300">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
