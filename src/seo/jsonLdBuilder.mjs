export function buildAbsoluteUrl(baseUrl, routePath) {
  const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
  if (!routePath || routePath === '/') return `${cleanBase}/`;
  const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${cleanBase}${cleanPath}`;
}

export function findRoute(catalog, routePath) {
  return (catalog.routes || []).find((r) => r.path === routePath);
}

export function getChildRoutes(catalog, parentPath) {
  return (catalog.routes || []).filter((r) => r.parentPath === parentPath);
}

const CITY_AREAS = new Set([
  'Adana',
  'Mersin',
  'Tarsus',
  'Ceyhan',
  'Kozan',
  'Osmaniye',
  'Hatay',
  'Gaziantep',
]);

function buildAreaServedNodes(site) {
  const areas = (site.geo?.serviceAreas || []).map((area) => {
    if (area === 'Türkiye') return { '@type': 'Country', name: area };
    if (CITY_AREAS.has(area)) return { '@type': 'City', name: area };
    return { '@type': 'AdministrativeArea', name: `${area}, Adana` };
  });

  if (site.geo?.lat && site.geo?.lng) {
    areas.push({
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: Number(site.geo.lat),
        longitude: Number(site.geo.lng),
      },
      geoRadius: '250000',
    });
  }

  return areas;
}

export function buildOrganizationNode(catalog) {
  const { site, routes } = catalog;
  const serviceRoutes = (routes || []).filter((r) => r.kind === 'service');

  const node = {
    '@type': ['Organization', 'LocalBusiness', 'GeneralContractor'],
    '@id': `${site.url}/#organization`,
    name: site.legalName,
    legalName: site.legalName,
    alternateName: site.name,
    description: site.tagline,
    ...(site.slogan ? { slogan: site.slogan } : {}),
    url: `${site.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: site.logo,
      width: 1024,
      height: 768,
    },
    image: site.ogImage,
    telephone: site.phoneHref,
    email: site.email,
    foundingDate: site.foundingDate,
    taxID: site.taxNumber,
    identifier: {
      '@type': 'PropertyValue',
      name: site.taxOffice || 'Vergi Kimlik Numarası',
      value: site.taxNumber,
    },
    currenciesAccepted: 'TRY',
    priceRange: '₺₺₺',
    knowsLanguage: 'tr-TR',
    knowsAbout: [
      'Kamu Müteahhitliği (4734 Sayılı KİK)',
      'Afet ve Deprem Konutları İnşaatı',
      'Sağlık Ocağı ve Hastane Yapımı & Onarımı',
      'Konut, Rezidans ve Villa Projeleri',
      'Endüstriyel Fabrika ve Depo İnşaatı',
      'Altyapı, Tretuar ve Boru Hatları',
      'Lazer Screed Endüstriyel Saha Betonu',
      'Kentsel Dönüşüm ve Bina Güçlendirme',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.streetAddress,
      addressLocality: 'Çukurova',
      addressRegion: 'Adana',
      postalCode: site.postalCode,
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: Number(site.geo.lat),
      longitude: Number(site.geo.lng),
    },
    hasMap: site.hasMap,
    areaServed: buildAreaServedNodes(site),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: site.phoneHref,
        email: site.email,
        contactType: 'customer service',
        areaServed: 'TR',
        availableLanguage: ['Turkish'],
      },
      {
        '@type': 'ContactPoint',
        telephone: site.phoneHref,
        email: site.email,
        contactType: 'sales',
        areaServed: 'TR',
        availableLanguage: ['Turkish'],
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:30',
        closes: '18:30',
      },
    ],
  };

  if (serviceRoutes.length > 0) {
    node.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: '15 Disiplinde İnşaat, Kamu Müteahhitliği ve Altyapı Hizmetleri',
      itemListElement: serviceRoutes.map((srv) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: srv.navLabel,
          url: buildAbsoluteUrl(site.url, srv.path),
        },
      })),
    };
  }

  if (Array.isArray(site.sameAs) && site.sameAs.length > 0) {
    node.sameAs = site.sameAs;
  }
  return node;
}

export function buildRouteJsonLd(catalog, route) {
  const { site, faqs } = catalog;
  const canonicalUrl = buildAbsoluteUrl(site.url, route.path);
  const orgRef = { '@id': `${site.url}/#organization` };
  const routeImage = route.ogImage || site.ogImage;

  const isLogoImage = routeImage === site.logo || routeImage === site.ogImage;

  const pageTypeById = {
    kurumsal: ['WebPage', 'AboutPage'],
    hizmetler: ['WebPage', 'CollectionPage'],
    projeler: ['WebPage', 'CollectionPage'],
    iletisim: ['WebPage', 'ContactPage'],
  };
  const webPageType =
    route.kind === 'project'
      ? ['WebPage', 'ItemPage']
      : pageTypeById[route.id] || 'WebPage';

  const webPageNode = {
    '@type': webPageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: route.title,
    description: route.description,
    inLanguage: 'tr-TR',
    ...(route.lastmod ? { dateModified: route.lastmod } : {}),
    isPartOf: { '@id': `${site.url}/#website` },
    about: orgRef,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: routeImage,
      ...(isLogoImage ? { width: 1024, height: 768 } : {}),
    },
    breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    alternateName: site.legalName,
    description: site.tagline,
    inLanguage: 'tr-TR',
    publisher: orgRef,
  };

  const crumbs = [{ name: 'Ana Sayfa', item: `${site.url}/` }];
  if (route.parentPath) {
    const parent = findRoute(catalog, route.parentPath);
    if (parent) {
      crumbs.push({ name: parent.navLabel, item: buildAbsoluteUrl(site.url, parent.path) });
    }
  }
  if (route.path !== '/') {
    crumbs.push({ name: route.navLabel, item: canonicalUrl });
  }
  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };

  const graph = [buildOrganizationNode(catalog), websiteNode, webPageNode, breadcrumbNode];

  if (route.kind === 'service') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: route.h1,
      serviceType: route.serviceType || route.navLabel,
      category: 'İnşaat, Mühendislik ve Taahhüt',
      description: route.description,
      url: canonicalUrl,
      image: route.image ? buildAbsoluteUrl(site.url, route.image) : routeImage,
      provider: orgRef,
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Kamu kurumları, sanayi kuruluşları, yatırımcılar ve bireysel mülk sahipleri',
      },
      areaServed: buildAreaServedNodes(site),
    });
  }

  if (route.kind === 'project') {
    const loc = String(route.location || '');
    const districtMatch = loc.match(/(Çukurova|Seyhan|Yüreğir|Ceyhan|Sarıçam|Kozan|Kızıldere|Kurttepe|Güzelyalı)/i);
    const addressLocality = districtMatch ? districtMatch[1] : 'Adana';
    graph.push({
      '@type': 'CreativeWork',
      '@id': `${canonicalUrl}#project`,
      name: route.h1,
      description: route.leadSummary,
      inLanguage: 'tr-TR',
      ...(route.keywords ? { keywords: route.keywords } : {}),
      url: canonicalUrl,
      image: route.image ? buildAbsoluteUrl(site.url, route.image) : routeImage,
      creator: orgRef,
      locationCreated: {
        '@type': 'Place',
        name: route.location,
        address: {
          '@type': 'PostalAddress',
          addressLocality,
          addressRegion: 'Adana',
          addressCountry: 'TR',
        },
      },
      ...(route.client ? { sourceOrganization: { '@type': 'Organization', name: route.client } } : {}),
      creativeWorkStatus: route.statusLabel,
    });
  }

  const children = getChildRoutes(catalog, route.path);
  if (children.length > 0) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#itemlist`,
      name: route.navLabel,
      numberOfItems: children.length,
      itemListElement: children.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.navLabel,
        url: buildAbsoluteUrl(site.url, c.path),
      })),
    });
  }

  if ((route.id === 'home' || route.id === 'hizmetler') && Array.isArray(faqs) && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
