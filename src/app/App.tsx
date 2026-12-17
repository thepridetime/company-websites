import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import { AuthProvider } from "./context/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { MarketsTicker } from "./components/MarketsTicker";
import { PageLayout } from "./components/PageLayout";
import { PremiumPage } from "./components/pages/PremiumPage";
import { Preloader } from "./components/Preloader";

// ============================================================
// MAIN PAGES
// ============================================================

import { HomePage } from "./components/pages/HomePage";
import { TechnologyPage } from "./components/pages/TechnologyPage";
import { FinancePage } from "./components/pages/FinancePage";
import { BillionairesPage } from "./components/pages/BillionairesPage";
import { WorldPage } from "./components/pages/WorldPage";
import { InternationalNewsPage } from "./components/pages/InternationalNewsPage";
import { StartupSuccessPage } from "./components/pages/Startupsuccesspage";
import { ConsumerRetailPage } from "./components/pages/ConsumerRetailPage";

import { CybersecurityPage } from "./components/pages/CybersecurityPage";
import { EnergyPage } from "./components/pages/EnergyPage";
import { HealthcarePage } from "./components/pages/HealthcarePage";
import { ManufacturingPage } from "./components/pages/ManufacturingPage";
import { SmartCitiesPage } from "./components/pages/SmartCitiesPage";
import { SupplyChainPage } from "./components/pages/SupplyChainPage";

import { FeaturedPage } from "./components/pages/FeaturedPage";
import { BreakingNewsPage } from "./components/pages/BreakingNewsPage";
import { MarketsPage } from "./components/pages/MarketsPage";
import { CoverStoriesPage } from "./components/pages/CoverStoriesPage";
import { WhiteHouseWatchPage } from "./components/pages/WhiteHouseWatchPage";
import { BusinessNewsPage } from "./components/pages/BusinessNewsPage";
import { ArticleDetailPage } from "./components/pages/ArticleDetailPage";
import { LeadershipGovernancePage } from "./components/pages/LeadershipGovernancePage";
import { SustainabilityEsgPage } from "./components/pages/SustainabilityEsgPage";
import { InnovationPage } from "./components/pages/InnovationPage";
import { MagazinePage } from "./components/pages/MagazinePage";
import { CeoSpotlightPage } from "./components/pages/CeoSpotlightPage";
import { AboutUsPage } from "./components/pages/AboutUsPage";
//import { ContactPage } from "./components/pages/ContactPage";
import { AdvertisePage } from "./components/pages/AdvertisePage";
import { CareersPage } from "./components/pages/CareersPage";

// ============================================================
// MERGERS & ACQUISITIONS
// Separate editorial section with its own article routes.
// ============================================================

import {
  MergersAcquisitionsPage,
  MergersAcquisitionsArticlePage,
} from "./components/pages/MergersAcquisitionsPage";

// ============================================================
// LEGAL / SYSTEM PAGES
// ============================================================

import { Privacy } from "./components/pages/Privacy";
import { Terms } from "./components/pages/Terms";
import { DisclaimerPage } from "./components/pages/DisclaimerPage";
import { CookiePolicy } from "./components/pages/CookiePolicy";
import { Accessibility } from "./components/pages/Accessibility";
import { ResetPasswordPage } from "./components/pages/ResetPasswordPage";
import { NotFoundPage } from "./components/pages/NotFoundPage";
import { SitemapPage } from "./components/pages/SitemapPage";

// ============================================================
// AUTH PAGES
// ============================================================

import { LoginPage } from "./components/auth/LoginPage";
import { SignUpPage } from "./components/auth/SignUpPage";
import { DashboardPage } from "./components/auth/DashboardPage";
import { EditProfilePage } from "./components/auth/EditProfilePage";
import { NotificationSettingsPage } from "./components/auth/NotificationSettingsPage";
import { PrivacyDataPage } from "./components/auth/PrivacyDataPage";
import { SearchResultsPage } from "./context/SearchResultsPage";
import { ScrollToTop } from "./components/ScrollToTop";
import { RouteAdScripts } from "./components/RouteAdScripts";
import { NewsroomDashboard } from "./components/admin/NewsroomDashboard";
import { ArticleEditorPage } from "./components/admin/ArticleEditorPage";
import { DynamicArticlePage } from "./components/pages/DynamicArticlePage";

// ============================================================
// MAGAZINE LAYOUT
// ============================================================

interface MagazineLayoutProps {
  children: React.ReactNode;
  showLeftSidebar?: boolean;
  showRightSidebar?: boolean;
  topBanner?: boolean;
}

function MagazineLayout({
  children,
  showLeftSidebar = false,
  showRightSidebar = false,
  topBanner = false,
}: MagazineLayoutProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <Header />
        <MarketsTicker />
      </div>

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
       <Preloader />
        <ScrollToTop />
        <RouteAdScripts />
        <ErrorBoundary>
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
              <MagazineLayout>
                <MagazinePage />
              </MagazineLayout>
            }
          />

          {/* ==================================================
              ADDITIONAL NEWS PAGES
              ================================================== */}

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
        </ErrorBoundary>
      </BrowserRouter>
    </AuthProvider>
  );
}
