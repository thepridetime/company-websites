import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import { AuthProvider } from "./context/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { MarketsTicker } from "./components/MarketsTicker";
import { PageLayout } from "./components/PageLayout";
import { ScrollToTop } from "./components/ScrollToTop";
import { RouteAdScripts } from "./components/RouteAdScripts";
import { HomePage } from "./components/pages/HomePage";

const lazyNamed = <T extends Record<string, React.ComponentType<any>>>(
  loader: () => Promise<T>,
  name: keyof T
) => lazy(() => loader().then((m) => ({ default: m[name] })));

// ============================================================
// MAIN PAGES (CODE-SPLIT PER ROUTE)
// ============================================================

const PremiumPage = lazyNamed(() => import("./components/pages/PremiumPage"), "PremiumPage");
const TechnologyPage = lazyNamed(() => import("./components/pages/TechnologyPage"), "TechnologyPage");
const TechVerticalPage = lazyNamed(() => import("./components/pages/TechVerticalPage"), "TechVerticalPage");
const FinancePage = lazyNamed(() => import("./components/pages/FinancePage"), "FinancePage");
const BillionairesPage = lazyNamed(() => import("./components/pages/BillionairesPage"), "BillionairesPage");
const WorldPage = lazyNamed(() => import("./components/pages/WorldPage"), "WorldPage");
const InternationalNewsPage = lazyNamed(() => import("./components/pages/InternationalNewsPage"), "InternationalNewsPage");
const StartupSuccessPage = lazyNamed(() => import("./components/pages/Startupsuccesspage"), "StartupSuccessPage");
const ConsumerRetailPage = lazyNamed(() => import("./components/pages/ConsumerRetailPage"), "ConsumerRetailPage");

const CybersecurityPage = lazyNamed(() => import("./components/pages/CybersecurityPage"), "CybersecurityPage");
const EnergyPage = lazyNamed(() => import("./components/pages/EnergyPage"), "EnergyPage");
const HealthcarePage = lazyNamed(() => import("./components/pages/HealthcarePage"), "HealthcarePage");
const ManufacturingPage = lazyNamed(() => import("./components/pages/ManufacturingPage"), "ManufacturingPage");
const SmartCitiesPage = lazyNamed(() => import("./components/pages/SmartCitiesPage"), "SmartCitiesPage");
const SupplyChainPage = lazyNamed(() => import("./components/pages/SupplyChainPage"), "SupplyChainPage");

const FeaturedPage = lazyNamed(() => import("./components/pages/FeaturedPage"), "FeaturedPage");
const BreakingNewsPage = lazyNamed(() => import("./components/pages/BreakingNewsPage"), "BreakingNewsPage");
const MarketsPage = lazyNamed(() => import("./components/pages/MarketsPage"), "MarketsPage");
const CoverStoriesPage = lazyNamed(() => import("./components/pages/CoverStoriesPage"), "CoverStoriesPage");
const WhiteHouseWatchPage = lazyNamed(() => import("./components/pages/WhiteHouseWatchPage"), "WhiteHouseWatchPage");
const BusinessNewsPage = lazyNamed(() => import("./components/pages/BusinessNewsPage"), "BusinessNewsPage");
const ArticleDetailPage = lazyNamed(() => import("./components/pages/ArticleDetailPage"), "ArticleDetailPage");
const LeadershipGovernancePage = lazyNamed(() => import("./components/pages/LeadershipGovernancePage"), "LeadershipGovernancePage");
const SustainabilityEsgPage = lazyNamed(() => import("./components/pages/SustainabilityEsgPage"), "SustainabilityEsgPage");
const InnovationPage = lazyNamed(() => import("./components/pages/InnovationPage"), "InnovationPage");
const MagazinePage = lazyNamed(() => import("./components/pages/MagazinePage"), "MagazinePage");
const MagazineFlipbookPage = lazyNamed(() => import("./components/pages/MagazineFlipbookPage"), "MagazineFlipbookPage");
const CeoSpotlightPage = lazyNamed(() => import("./components/pages/CeoSpotlightPage"), "CeoSpotlightPage");
const AboutUsPage = lazyNamed(() => import("./components/pages/AboutUsPage"), "AboutUsPage");
const AdvertisePage = lazyNamed(() => import("./components/pages/AdvertisePage"), "AdvertisePage");
const CareersPage = lazyNamed(() => import("./components/pages/CareersPage"), "CareersPage");
const BooksAndMediaPage = lazyNamed(() => import("./components/pages/BooksAndMediaPage"), "BooksAndMediaPage");
const TopicPage = lazyNamed(() => import("./components/MarketsTicker"), "TopicPage");

const MergersAcquisitionsPage = lazyNamed(() => import("./components/pages/MergersAcquisitionsPage"), "MergersAcquisitionsPage");
const MergersAcquisitionsArticlePage = lazyNamed(() => import("./components/pages/MergersAcquisitionsPage"), "MergersAcquisitionsArticlePage");

// ============================================================
// LEGAL / SYSTEM PAGES
// ============================================================

const Privacy = lazyNamed(() => import("./components/pages/Privacy"), "Privacy");
const Terms = lazyNamed(() => import("./components/pages/Terms"), "Terms");
const DisclaimerPage = lazyNamed(() => import("./components/pages/DisclaimerPage"), "DisclaimerPage");
const CookiePolicy = lazyNamed(() => import("./components/pages/CookiePolicy"), "CookiePolicy");
const Accessibility = lazyNamed(() => import("./components/pages/Accessibility"), "Accessibility");
const ResetPasswordPage = lazyNamed(() => import("./components/pages/ResetPasswordPage"), "ResetPasswordPage");
const NotFoundPage = lazyNamed(() => import("./components/pages/NotFoundPage"), "NotFoundPage");
const SitemapPage = lazyNamed(() => import("./components/pages/SitemapPage"), "SitemapPage");

// ============================================================
// AUTH & ADMIN PAGES
// ============================================================

const LoginPage = lazyNamed(() => import("./components/auth/LoginPage"), "LoginPage");
const SignUpPage = lazyNamed(() => import("./components/auth/SignUpPage"), "SignUpPage");
const DashboardPage = lazyNamed(() => import("./components/auth/DashboardPage"), "DashboardPage");
const EditProfilePage = lazyNamed(() => import("./components/auth/EditProfilePage"), "EditProfilePage");
const NotificationSettingsPage = lazyNamed(() => import("./components/auth/NotificationSettingsPage"), "NotificationSettingsPage");
const PrivacyDataPage = lazyNamed(() => import("./components/auth/PrivacyDataPage"), "PrivacyDataPage");
const SearchResultsPage = lazyNamed(() => import("./context/SearchResultsPage"), "SearchResultsPage");
const NewsroomDashboard = lazyNamed(() => import("./components/admin/NewsroomDashboard"), "NewsroomDashboard");
const ArticleEditorPage = lazyNamed(() => import("./components/admin/ArticleEditorPage"), "ArticleEditorPage");
const DynamicArticlePage = lazyNamed(() => import("./components/pages/DynamicArticlePage"), "DynamicArticlePage");

// ============================================================
// MAGAZINE LAYOUT
// ============================================================

interface MagazineLayoutProps {
  children: React.ReactNode;
  showLeftSidebar?: boolean;
  showRightSidebar?: boolean;
  topBanner?: boolean;
  showTicker?: boolean;
}

function MagazineLayout({
  children,
  showLeftSidebar = false,
  showRightSidebar = false,
  topBanner = false,
  showTicker = true,
}: MagazineLayoutProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      {showTicker && (
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <MarketsTicker />
        </div>
      )}

      <PageLayout
        showLeftSidebar={showLeftSidebar}
        showRightSidebar={showRightSidebar}
        topBanner={topBanner}
      >
        {children}
      </PageLayout>

      <Footer />
    </div>
  );
}

// ============================================================
// APPLICATION
// ============================================================

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || "Unexpected page error" };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Page render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ED1C24] mb-2">
            The Pride Times
          </p>
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-3">
            Unable to load this section
          </h1>
          <p className="text-sm text-gray-600 max-w-md mb-6">
            A rendering error occurred while loading this page. You can reload or return to the homepage.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-black text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 cursor-pointer"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="border border-gray-300 text-gray-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-black"
            >
              Back to Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
       
        <ScrollToTop />
        <RouteAdScripts />
        <ErrorBoundary>
          <Suspense fallback={<div className="min-h-screen bg-[#faf9f9]" />}>
          <Routes>

          {/* ==================================================
              AUTH / STANDALONE PAGES
              ================================================== */}

          <Route path="/login" element={<LoginPage />} />

          <Route path="/signup" element={<SignUpPage />} />

          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/profile" element={<EditProfilePage />} />
          <Route path="/dashboard/notifications" element={<NotificationSettingsPage />} />
          <Route path="/dashboard/privacy" element={<PrivacyDataPage />} />
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/search" element={<MagazineLayout><SearchResultsPage /></MagazineLayout>} />

          <Route
            path="/reset-password"
            element={<ResetPasswordPage />}
          />

          {/* ==================================================
              LEGAL PAGES
              ================================================== */}

          <Route path="/privacy" element={<MagazineLayout><Privacy /></MagazineLayout>} />
          <Route path="/Privacy" element={<MagazineLayout><Privacy /></MagazineLayout>} />

          <Route path="/terms" element={<MagazineLayout><Terms /></MagazineLayout>} />
          <Route path="/Terms" element={<MagazineLayout><Terms /></MagazineLayout>} />
          <Route path="/terms-of-service" element={<MagazineLayout><Terms /></MagazineLayout>} />

          <Route path="/disclaimer" element={<MagazineLayout><DisclaimerPage /></MagazineLayout>} />
          <Route path="/Disclaimer" element={<MagazineLayout><DisclaimerPage /></MagazineLayout>} />

          <Route path="/cookiepolicy" element={<MagazineLayout><CookiePolicy /></MagazineLayout>} />
          <Route path="/cookie-policy" element={<MagazineLayout><CookiePolicy /></MagazineLayout>} />

          <Route path="/sitemap" element={<MagazineLayout><SitemapPage /></MagazineLayout>} />
          <Route
            path="/accessibility"
            element={<MagazineLayout><Accessibility /></MagazineLayout>}
          />

          {/* ==================================================
              HOME
              ================================================== */}

          <Route
            path="/"
            element={
              <MagazineLayout>
                <HomePage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              MAIN CATEGORY PAGES
              ================================================== */}

          <Route
            path="/technology"
            element={
              <MagazineLayout>
                <TechnologyPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/it"
            element={
              <MagazineLayout>
                <TechVerticalPage vertical="it" />
              </MagazineLayout>
            }
          />

          <Route
            path="/software"
            element={
              <MagazineLayout>
                <TechVerticalPage vertical="software" />
              </MagazineLayout>
            }
          />

          <Route
            path="/science"
            element={
              <MagazineLayout>
                <TechVerticalPage vertical="science" />
              </MagazineLayout>
            }
          />

          <Route
            path="/finance"
            element={
              <MagazineLayout>
                <FinancePage />
              </MagazineLayout>
            }
          />

          <Route
            path="/billionaires"
            element={
              <MagazineLayout>
                <BillionairesPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/world"
            element={
              <MagazineLayout>
                <WorldPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/international-news"
            element={
              <MagazineLayout>
                <InternationalNewsPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/startup-success"
            element={
              <MagazineLayout>
                <StartupSuccessPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/consumer-retail"
            element={
              <MagazineLayout>
                <ConsumerRetailPage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              HEADER CATEGORY PAGES
              ================================================== */}

          <Route
            path="/cybersecurity"
            element={
              <MagazineLayout>
                <CybersecurityPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/energy"
            element={
              <MagazineLayout>
                <EnergyPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/healthcare"
            element={
              <MagazineLayout>
                <HealthcarePage />
              </MagazineLayout>
            }
          />

          <Route
            path="/manufacturing"
            element={
              <MagazineLayout>
                <ManufacturingPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/smart-cities"
            element={
              <MagazineLayout>
                <SmartCitiesPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/supply-chain"
            element={
              <MagazineLayout>
                <SupplyChainPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/magazine"
            element={
              <MagazineLayout showTicker={false}>
                <MagazinePage />
              </MagazineLayout>
            }
          />

          <Route
            path="/magazine/read/:id"
            element={<MagazineFlipbookPage />}
          />

          {/* ==================================================
              ADDITIONAL NEWS PAGES
              ================================================== */}

          {/* ==================================================
              BOOKS & STORIES + MEDIA SECTIONS
              ================================================== */}

          <Route path="/topic/:name" element={<MagazineLayout><TopicPage /></MagazineLayout>} />
          <Route path="/books" element={<MagazineLayout><BooksAndMediaPage section="Books" /></MagazineLayout>} />
          <Route path="/authors" element={<MagazineLayout><BooksAndMediaPage section="Authors" /></MagazineLayout>} />
          <Route path="/reviews" element={<MagazineLayout><BooksAndMediaPage section="Reviews" /></MagazineLayout>} />
          <Route path="/biographies" element={<MagazineLayout><BooksAndMediaPage section="Biographies" /></MagazineLayout>} />
          <Route path="/inspiring-stories" element={<MagazineLayout><BooksAndMediaPage section="Inspiring Stories" /></MagazineLayout>} />
          <Route path="/videos" element={<MagazineLayout><BooksAndMediaPage section="Videos" /></MagazineLayout>} />
          <Route path="/podcasts" element={<MagazineLayout><BooksAndMediaPage section="Podcasts" /></MagazineLayout>} />
          <Route path="/events" element={<MagazineLayout><BooksAndMediaPage section="Events" /></MagazineLayout>} />
          <Route path="/awards" element={<MagazineLayout><BooksAndMediaPage section="Awards" /></MagazineLayout>} />

          <Route
            path="/featured"
            element={
              <MagazineLayout>
                <FeaturedPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/breaking-news"
            element={
              <MagazineLayout>
                <BreakingNewsPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/markets"
            element={
              <MagazineLayout>
                <MarketsPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/cover-stories"
            element={
              <MagazineLayout>
                <CoverStoriesPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/white-house-watch"
            element={
              <MagazineLayout>
                <WhiteHouseWatchPage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              BUSINESS NEWS
              Existing Business page remains unchanged.
              ================================================== */}

          <Route
            path="/business-news"
            element={
              <MagazineLayout>
                <BusinessNewsPage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              MERGERS & ACQUISITIONS
              Independent landing page and article details.
              ================================================== */}

          <Route
            path="/mergers-acquisitions"
            element={
              <MagazineLayout>
                <MergersAcquisitionsPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/mergers-acquisitions/:slug"
            element={
              <MagazineLayout>
                <MergersAcquisitionsArticlePage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              GENERAL ARTICLE DETAIL PAGES
              Homepage article cards navigate to:
              /article/<article-slug>
              ================================================== */}

          <Route
            path="/article/:id"
            element={
              <MagazineLayout>
                <ArticleDetailPage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              LEADERSHIP & INNOVATION
              ================================================== */}

          <Route
            path="/leadership"
            element={<Navigate to="/leadership-governance" replace />}
          />

          <Route
            path="/leadership-governance"
            element={
              <MagazineLayout>
                <LeadershipGovernancePage />
              </MagazineLayout>
            }
          />

          <Route
            path="/sustainability-esg"
            element={
              <MagazineLayout>
                <SustainabilityEsgPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/innovation"
            element={
              <MagazineLayout>
                <InnovationPage />
              </MagazineLayout>
            }
          />

          <Route
            path="/ceospotlight"
            element={
              <MagazineLayout>
                <CeoSpotlightPage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              ABOUT US
              Standalone site-shell route.
              ================================================== */}

          <Route
            path="/about-us"
            element={
              <div className="min-h-screen bg-white flex flex-col">
                <Header />

                <MarketsTicker />

                <main className="flex-1">
                  <AboutUsPage />
                </main>

                <Footer />
              </div>
            }
          />

          <Route
            path="/about"
            element={
              <div className="min-h-screen bg-white flex flex-col">
                <Header />

                <MarketsTicker />

                <main className="flex-1">
                  <AboutUsPage />
                </main>

                <Footer />
              </div>
            }
          />

          {/* ==================================================
              CONTACT US
              Standalone site-shell route.
              ================================================== */}

          <Route
            path="/contact-us"
            element={
              <div className="min-h-screen bg-white flex flex-col">
                <Header />

                <MarketsTicker />

                <main className="flex-1">
                  {/* <ContactPage /> */}
                </main>

                <Footer />
              </div>
            }
          />

          <Route
            path="/contact"
            element={
              <div className="min-h-screen bg-white flex flex-col">
                <Header />

                <MarketsTicker />

                <main className="flex-1">
                  {/* <ContactPage /> */}
                </main>

                <Footer />
              </div>
            }
          />

          <Route
            path="/advertise"
            element={
              <div className="min-h-screen bg-white flex flex-col">
                <Header />

                <MarketsTicker />

                <main className="flex-1">
                  <AdvertisePage />
                </main>

                <Footer />
              </div>
            }
          />

          <Route
            path="/careers"
            element={
              <div className="min-h-screen bg-white flex flex-col">
                <Header />

                <MarketsTicker />

                <main className="flex-1">
                  <CareersPage />
                </main>

                <Footer />
              </div>
            }
          />

          {/* ==================================================
              MORE
              ================================================== */}

          <Route
            path="/more"
            element={
              <MagazineLayout>
                <FeaturedPage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              NEWSROOM EDITORIAL CMS
              ================================================== */}
          <Route path="/newsroom" element={<NewsroomDashboard />} />
          <Route path="/newsroom/new" element={<ArticleEditorPage />} />
          <Route path="/newsroom/edit/:id" element={<ArticleEditorPage />} />

          {/* ==================================================
              DYNAMIC ARTICLE READER
              ================================================== */}
          <Route
            path="/news/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/world/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/business-news/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/markets/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/tech/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/manufacturing/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/healthcare/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/energy/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/sustainability/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/leadership/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />
          <Route
            path="/startups/:slug"
            element={
              <MagazineLayout>
                <DynamicArticlePage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              404 CATCH-ALL (NOT FOUND)
              ================================================== */}

          <Route
            path="*"
            element={
              <MagazineLayout>
                <NotFoundPage />
              </MagazineLayout>
            }
          />

          </Routes>
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>
    </AuthProvider>
  );
}
