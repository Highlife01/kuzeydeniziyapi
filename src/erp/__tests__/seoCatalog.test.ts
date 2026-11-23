import { describe, expect, it } from 'vitest';
import { SEED_PROJECTS } from '../../data/seedData';
import { SERVICES_CATALOG } from '../../data/servicesData';
import {
  SEO_ROUTES,
  SEO_SITE,
  buildAbsoluteUrl,
  buildRouteJsonLd,
  getSeoRouteByPath,
} from '../../seo/seoData';

describe('SEO & GEO Catalog Integrity', () => {
  it('enforces canonical kuzeydenizinsaat.com.tr identity and contact info', () => {
    expect(SEO_SITE.url).toBe('https://www.kuzeydenizinsaat.com.tr');
    expect(SEO_SITE.domain).toBe('www.kuzeydenizinsaat.com.tr');
    expect(SEO_SITE.email).toBe('info@kuzeydenizinsaat.com.tr');
    expect(SEO_SITE.ogImage).toContain('https://www.kuzeydenizinsaat.com.tr/');
  });

  it('covers all 15 SERVICES_CATALOG disciplines as SEO routes', () => {
    const serviceRoutes = SEO_ROUTES.filter((r) => r.kind === 'service');
    expect(serviceRoutes.length).toBe(SERVICES_CATALOG.length);

    for (const service of SERVICES_CATALOG) {
      const route = getSeoRouteByPath(`/hizmetler/${service.id}`);
      expect(route, `Missing SEO route for service /hizmetler/${service.id}`).toBeDefined();
      expect(route?.parentPath).toBe('/hizmetler');
      expect(route?.title).toBeTruthy();
      expect(route?.description).toBeTruthy();
    }
  });

  it('covers all SEED_PROJECTS entries as SEO project routes with aligned slugs', () => {
    const projectRoutes = SEO_ROUTES.filter((r) => r.kind === 'project');
    expect(projectRoutes.length).toBe(SEED_PROJECTS.length);

    for (const project of SEED_PROJECTS) {
      const expectedPath = `/projeler/${project.id.replace(/^prj-/, '')}`;
      const route =
        SEO_ROUTES.find((r) => r.kind === 'project' && r.projectId === project.id) ||
        getSeoRouteByPath(expectedPath);
      expect(route, `Missing SEO route for project ${project.id}`).toBeDefined();
      expect(route?.projectId).toBe(project.id);
      expect(route?.path).toBe(expectedPath);
      expect(route?.parentPath).toBe('/projeler');
    }
  });

  it('keeps all route paths unique and all relatedPaths valid', () => {
    const pathSet = new Set(SEO_ROUTES.map((r) => r.path));
    expect(pathSet.size).toBe(SEO_ROUTES.length);

    for (const route of SEO_ROUTES) {
      expect(route.path.startsWith('/')).toBe(true);
      expect(buildAbsoluteUrl(route.path).startsWith('https://www.kuzeydenizinsaat.com.tr')).toBe(
        true
      );
      for (const relPath of route.relatedPaths || []) {
        expect(pathSet.has(relPath), `Invalid relatedPath "${relPath}" in ${route.path}`).toBe(
          true
        );
      }
    }
  });

  it('generates rich Schema.org @graph with LocalBusiness, GeoCircle, Service/CreativeWork, and FAQPage', () => {
    const homeRoute = getSeoRouteByPath('/');
    expect(homeRoute).toBeDefined();
    const homeLd = buildRouteJsonLd(homeRoute!) as { '@graph': Record<string, unknown>[] };
    const homeTypes = homeLd['@graph'].flatMap((n) =>
      Array.isArray(n['@type']) ? n['@type'] : [n['@type']]
    );
    expect(homeTypes).toContain('GeneralContractor');
    expect(homeTypes).toContain('LocalBusiness');
    expect(homeTypes).toContain('WebSite');
    expect(homeTypes).toContain('FAQPage');

    const orgNode = homeLd['@graph'].find(
      (n) => Array.isArray(n['@type']) && n['@type'].includes('GeneralContractor')
    );
    expect(orgNode?.email).toBe('info@kuzeydenizinsaat.com.tr');
    expect(Array.isArray(orgNode?.areaServed)).toBe(true);
    expect(
      (orgNode?.areaServed as Record<string, unknown>[]).some((a) => a['@type'] === 'GeoCircle')
    ).toBe(true);

    const serviceRoute = getSeoRouteByPath('/hizmetler/kamu-muteahhitligi');
    const serviceLd = buildRouteJsonLd(serviceRoute!) as { '@graph': Record<string, unknown>[] };
    expect(serviceLd['@graph'].some((n) => n['@type'] === 'Service')).toBe(true);
    expect(serviceLd['@graph'].some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);

    const projectRoute = getSeoRouteByPath('/projeler/ceyhan-ulus-saglik-ocagi');
    const projectLd = buildRouteJsonLd(projectRoute!) as { '@graph': Record<string, unknown>[] };
    expect(projectLd['@graph'].some((n) => n['@type'] === 'CreativeWork')).toBe(true);
  });
});
