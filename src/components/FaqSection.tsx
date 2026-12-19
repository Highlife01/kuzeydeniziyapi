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
      className="py-16 sm:py-20 bg-white border-t border-slate-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4EC] text-[#F25C05] font-bold text-xs uppercase tracking-wider border border-[#F25C05]/20">
            <i className="fa-solid fa-circle-question" />
            <span>Bilgi Merkezi</span>
          </div>
          <h2 id="faq-heading" className="text-2xl sm:text-4xl font-black text-[#042A53]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {SEO_FAQS.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-2xl border border-slate-200 bg-slate-50 open:bg-white open:border-[#F25C05]/50 open:shadow-md transition"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-bold text-sm sm:text-base text-[#042A53]">
                <span>{item.q}</span>
                <i className="fa-solid fa-chevron-down text-xs text-[#F25C05] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-5 pt-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
