import React, { useState, useEffect, useCallback } from 'react';
import { SiteHeader, SiteFooter, FloatingEnquiryButton } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { QuotePage } from './pages/QuotePage';
import {
  AboutPage,
  ServicesOverviewPage,
  CraneRentalPage,
  EquipmentPage,
  IndustriesPage,
  ProjectsPage,
  ProjectDetailPage,
  SafetyPage,
  FaqsPage,
  InsightsPage,
  InsightDetailPage,
  ContactPage,
  LegalPage,
} from './pages/InnerPages';
import { COMPANY_INFO, SERVICES, PROJECTS, INSIGHTS } from './data/siteData';

function getPageSeo(path: string): { title: string; description: string } {
  if (path === '/' || path === '') {
    return {
      title: `${COMPANY_INFO.name} – Crane Rental & Heavy Lifting Services`,
      description:
        'Professional crane rental and heavy lifting solutions for construction, industrial machinery moving, structural installation, and infrastructure projects.',
    };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) {
      return { title: service.seoTitle, description: service.seoDescription };
    }
  }
  if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '');
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return {
        title: `${project.title} | ${COMPANY_INFO.name}`,
        description: project.summary,
      };
    }
  }
  if (path.startsWith('/insights/')) {
    const slug = path.replace('/insights/', '');
    const article = INSIGHTS.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title} | ${COMPANY_INFO.name}`,
        description: article.excerpt,
      };
    }
  }

  const map: Record<string, { title: string; description: string }> = {
    '/about': {
      title: `About Us | ${COMPANY_INFO.name}`,
      description:
        'Learn about our project-focused approach to crane rental, heavy lifting coordination, and industrial equipment handling.',
    },
    '/services': {
      title: `Our Crane Rental & Heavy Lifting Services | ${COMPANY_INFO.name}`,
      description:
        'Explore eight specialized heavy lifting services covering construction materials, industrial machinery, structural components, and civil infrastructure.',
    },
    '/crane-rental': {
      title: `Crane Rental Solutions | ${COMPANY_INFO.name}`,
      description:
        'Flexible short-duration, phased construction, and extended infrastructure crane hire configurations tailored to site requirements.',
    },
    '/equipment': {
      title: `Equipment & Crane Capabilities | ${COMPANY_INFO.name}`,
      description:
        'Inspect mobile cranes, crawler cranes, tower crane support, and heavy rigging configurations matched to demanding project radii.',
    },
    '/industries': {
      title: `Industries We Serve | ${COMPANY_INFO.name}`,
      description:
        'Crane hire and heavy lifting support across construction, civil infrastructure, industrial manufacturing, logistics, and commercial projects.',
    },
    '/projects': {
      title: `Project Portfolio | ${COMPANY_INFO.name}`,
      description:
        'Explore practical heavy lifting work across structural steel erection, bridge girders, machinery transfers, and warehouse loading.',
    },
    '/safety': {
      title: `Safety & Operational Practices | ${COMPANY_INFO.name}`,
      description:
        'Our structured approach to load verification, ground assessment, lift planning, and site team coordination.',
    },
    '/faqs': {
      title: `Crane Rental FAQs | ${COMPANY_INFO.name}`,
      description:
        'Answers to frequently asked questions about crane rental services, quote information, machinery moving, and availability.',
    },
    '/insights': {
      title: `Industry Insights & Lifting Guides | ${COMPANY_INFO.name}`,
      description:
        'Practical guides on crane mobilization, working radius calculations, and heavy machinery relocation planning.',
    },
    '/contact': {
      title: `Contact Us | ${COMPANY_INFO.name}`,
      description:
        'Connect directly with our crane dispatch and project coordination desk by phone, email, or online enquiry.',
    },
    '/request-quote': {
      title: `Request a Project Quote | ${COMPANY_INFO.name}`,
      description:
        'Submit your project location, load profile, lifting service requirements, and site drawings for a crane rental quote.',
    },
    '/privacy': {
      title: `Privacy Policy | ${COMPANY_INFO.name}`,
      description: `Privacy notice and data handling practices for ${COMPANY_INFO.name}.`,
    },
    '/terms': {
      title: `Terms and Conditions | ${COMPANY_INFO.name}`,
      description: `Website and crane rental enquiry terms for ${COMPANY_INFO.name}.`,
    },
  };

  return (
    map[path] ?? {
      title: `${COMPANY_INFO.name} – Crane Rental & Heavy Lifting Services`,
      description: COMPANY_INFO.description,
    }
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const p = window.location.pathname;
    return p === '' ? '/' : p.replace(/\/+$/, '') || '/';
  });
  const [preselectedService, setPreselectedService] = useState<string>('');

  const navigate = useCallback((path: string, serviceTitle?: string) => {
    const normalized = path.replace(/\/+$/, '') || '/';
    if (serviceTitle !== undefined) {
      setPreselectedService(serviceTitle);
    } else if (normalized !== '/request-quote') {
      setPreselectedService('');
    }
    if (window.location.pathname !== normalized) {
      try {
        window.history.pushState({}, '', normalized);
      } catch {
        // Fallback silently if running in restricted history context
      }
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname.replace(/\/+$/, '') || '/';
      setCurrentPath(p);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = getPageSeo(currentPath);
    document.title = seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') return <AboutPage onNavigate={navigate} />;
    if (currentPath === '/services') return <ServicesOverviewPage onNavigate={navigate} />;
    if (currentPath === '/crane-rental') return <CraneRentalPage onNavigate={navigate} />;
    if (currentPath === '/equipment') return <EquipmentPage onNavigate={navigate} />;
    if (currentPath === '/industries') return <IndustriesPage onNavigate={navigate} />;
    if (currentPath === '/projects') return <ProjectsPage onNavigate={navigate} />;
    if (currentPath === '/safety') return <SafetyPage onNavigate={navigate} />;
    if (currentPath === '/faqs') return <FaqsPage onNavigate={navigate} />;
    if (currentPath === '/insights') return <InsightsPage onNavigate={navigate} />;
    if (currentPath === '/contact') return <ContactPage onNavigate={navigate} />;
    if (currentPath === '/request-quote') {
      return <QuotePage initialService={preselectedService} onNavigate={navigate} />;
    }
    if (currentPath === '/privacy') return <LegalPage type="privacy" onNavigate={navigate} />;
    if (currentPath === '/terms') return <LegalPage type="terms" onNavigate={navigate} />;

    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const service = SERVICES.find((s) => s.slug === slug);
      if (service) {
        return <ServiceDetailPage service={service} onNavigate={navigate} />;
      }
      return <ServicesOverviewPage onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/projects/')) {
      const slug = currentPath.replace('/projects/', '');
      const project = PROJECTS.find((p) => p.slug === slug);
      if (project) {
        return <ProjectDetailPage project={project} onNavigate={navigate} />;
      }
      return <ProjectsPage onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/insights/')) {
      const slug = currentPath.replace('/insights/', '');
      const article = INSIGHTS.find((a) => a.slug === slug);
      if (article) {
        return <InsightDetailPage article={article} onNavigate={navigate} />;
      }
      return <InsightsPage onNavigate={navigate} />;
    }

    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EFF1ED] text-[#021202]">
      <SiteHeader currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <FloatingEnquiryButton currentPath={currentPath} onNavigate={navigate} />
      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
