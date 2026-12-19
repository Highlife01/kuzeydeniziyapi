import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicLayout } from '../components/PublicLayout';
import { SERVICES_CATALOG } from '../data/servicesData';
import { SEO_ROUTES, SEO_SITE } from '../seo/seoData';
import { NotFoundPage } from './NotFoundPage';

export const HizmetDetayPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const targetPath = `/hizmetler/${slug || ''}`;
  const route = SEO_ROUTES.find((r) => r.kind === 'service' && r.path === targetPath);

  if (!route) {
    return <NotFoundPage />;
  }

  const serviceCatalogItem = SERVICES_CATALOG.find((s) => s.id === slug);

  const related = (route.relatedPaths || [])
    .map((p) => SEO_ROUTES.find((r) => r.path === p))
    .filter(Boolean);
  const otherServices = SEO_ROUTES.filter(
    (r) => r.kind === 'service' && r.path !== route.path
  );

  return (
    <PublicLayout>
      {/* Hero Banner */}
      <section className="relative py-16 sm:py-24 bg-[#042A53] border-b border-[#063a73] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="İçerik Yolu" className="text-xs font-bold text-slate-300 flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-[#F7941D] transition">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link to="/hizmetler" className="hover:text-[#F7941D] transition">
              Faaliyet Alanları
            </Link>
            <span>/</span>
            <span className="text-[#F7941D]">{route.navLabel}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F7941D] text-xs font-black uppercase tracking-widest">
              <i className={serviceCatalogItem?.icon || 'fa-solid fa-screwdriver-wrench'} />
              <span>{serviceCatalogItem?.badge || route.heroBadge}</span>
            </div>
            {serviceCatalogItem?.count && (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F25C05]/20 border border-[#F25C05]/40 text-white text-xs font-mono font-bold">
                <i className="fa-solid fa-layer-group text-[#F7941D]" />
                <span>{serviceCatalogItem.count}</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl leading-tight">
            {route.h1}
          </h1>
          <p className="text-slate-200 max-w-3xl text-base sm:text-lg leading-relaxed font-normal">
            {route.leadSummary}
          </p>
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] blueprint-grid-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            {route.image && (
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <img
                  src={route.image}
                  alt={route.ogImageAlt || route.h1}
                  decoding="async"
                  className="w-full h-[380px] object-cover"
                />
              </div>
            )}

            {serviceCatalogItem && (
              <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${serviceCatalogItem.color} text-white flex items-center justify-center text-xl shadow-md shrink-0`}
                  >
                    <i className={serviceCatalogItem.icon} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#F25C05] block">
                      MÜHENDİSLİK &amp; UYGULAMA DETAYI
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-[#042A53]">
                      {serviceCatalogItem.title}
                    </h2>
                  </div>
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {serviceCatalogItem.shortDesc}
                </p>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700 text-sm leading-relaxed">
                  {serviceCatalogItem.detailedText}
                </div>

                {serviceCatalogItem.bullets.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-sm font-black uppercase tracking-wider text-[#042A53]">
                      Teknik Standartlar &amp; Şartname Uyumu
                    </h3>
                    <ul className="space-y-2.5">
                      {serviceCatalogItem.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#042A53] font-medium leading-relaxed">
                          <i className="fa-solid fa-circle-check text-[#F25C05] mt-1 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {serviceCatalogItem.items.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-black uppercase tracking-widest text-[#042A53]">
                        Kapsamdaki İmalat ve Taahhüt Kalemleri
                      </h3>
                      <span className="text-xs font-mono font-bold text-slate-500">
                        {serviceCatalogItem.items.length} Kalem
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {serviceCatalogItem.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 border border-slate-200/90 hover:border-[#F25C05] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 flex items-center gap-2 transition"
                        >
                          <i className="fa-solid fa-check text-emerald-600 text-[10px] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {route.highlights && route.highlights.length > 0 && (
              <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#042A53]">
                  Öne Çıkan Disiplin Avantajları
                </h2>
                <ul className="space-y-3">
                  {route.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <i className="fa-solid fa-award text-[#F25C05] mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(route.sections || []).map((sec, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#042A53]">{sec.heading}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.summary}</p>
                <ul className="space-y-2.5">
                  {sec.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <i className="fa-solid fa-angle-right text-[#F25C05] mt-1 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#042A53] text-white shadow-xl space-y-4 border border-[#063a73]">
              <div className="text-xs font-black uppercase tracking-widest text-[#F7941D]">
                Teknik Keşif &amp; Teklif
              </div>
              <h2 className="text-2xl font-black text-white">Projeniz İçin Teklif Alın</h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                {SEO_SITE.geo.serviceAreas.join(', ')} bölgelerinde yerinde keşif, metraj çıkarımı ve şartname
                incelemesi için mühendislik ekibimize doğrudan ulaşabilirsiniz.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to={`/iletisim?hizmet=${encodeURIComponent(serviceCatalogItem?.title || route.navLabel)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#F7941D] to-[#F25C05] hover:brightness-110 text-white font-black text-sm px-5 py-3.5 rounded-xl shadow-md transition"
                >
                  <span>Teklif Formu</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
                <a
                  href={`tel:${SEO_SITE.phoneHref}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-black text-sm px-5 py-3.5 rounded-xl border border-white/20 transition"
                >
                  <i className="fa-solid fa-phone text-[#F7941D]" />
                  <span>{SEO_SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {related.length > 0 && (
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#F25C05]">
                  İlgili Referans Projeler &amp; Disiplinler
                </h3>
                {related.map((rel) => rel && (
                  <Link
                    key={rel.path}
                    to={rel.path}
                    className="block p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#F25C05] transition space-y-1"
                  >
                    <div className="text-sm font-black text-[#042A53]">{rel.navLabel}</div>
                    <p className="text-xs text-slate-600 line-clamp-2">{rel.description}</p>
                  </Link>
                ))}
              </div>
            )}

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#042A53]">
                  Diğer Faaliyet Alanları
                </h3>
                <Link to="/hizmetler" className="text-xs font-bold text-[#F25C05] hover:underline">
                  Tümü ({otherServices.length + 1})
                </Link>
              </div>
              <div className="space-y-2">
                {otherServices.map((srv) => (
                  <Link
                    key={srv.path}
                    to={srv.path}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#0068C9] hover:text-[#0068C9] text-sm font-bold text-[#042A53] transition"
                  >
                    <span>{srv.navLabel}</span>
                    <i className="fa-solid fa-chevron-right text-xs text-[#F25C05]" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
};
