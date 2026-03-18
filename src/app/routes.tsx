import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { Landing } from "./pages/Landing";
import { Registration } from "./pages/Registration";
import { CreateRequest } from "./pages/CreateRequest";
import { MyRequests } from "./pages/MyRequests";
import { JobDetails } from "./pages/JobDetails";
import { JobApproval } from "./pages/JobApproval";
import { Pricing } from "./pages/Pricing";
import { AdminPanel } from "./pages/AdminPanel";
import { AdminInvites } from "./pages/AdminInvites";
import { EmailTemplateEditor } from "./pages/EmailTemplateEditor";
import { Messages } from "./pages/Messages";
import { CustomerDashboard } from "./pages/CustomerDashboard";
import { SupplierDashboard } from "./pages/SupplierDashboard";
import { AvailableJobs } from "./pages/AvailableJobs";
import { OfferBuilder } from "./pages/OfferBuilder";
import { OfferBuilderRouter } from "./pages/OfferBuilderRouter";
import { MyOffers } from "./pages/MyOffers";
import { NotificationCenter } from "./pages/NotificationCenter";
import { NotificationPreferences } from "./pages/NotificationPreferences";
import { SupplierProfile } from "./pages/SupplierProfile";
import { EditSupplierProfile } from "./pages/EditSupplierProfile";
import { CustomerProfile } from "./pages/CustomerProfile";
import { EditCustomerProfile } from "./pages/EditCustomerProfile";
import { SubscriptionSettings } from "./pages/SubscriptionSettings";
import { Login } from "./pages/Login";
import { SupplierLogin } from "./pages/SupplierLogin";
import { Signup } from "./pages/Signup";
import { OnboardingKunde } from "./pages/OnboardingKunde";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { TestOfferBuilder } from "./pages/TestOfferBuilder";
import { NotFound } from "./pages/NotFound";
import { ErrorBoundary } from "./pages/ErrorBoundary";
import { Pilot } from "./pages/Pilot";
import FacebookAssets from "./pages/FacebookAssets";
import LogoDownload from "./pages/LogoDownload";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import GDPRSettings from "./pages/GDPRSettings";
import AdminChatPanel from "./pages/AdminChatPanel";
import { AdminSupplierApprovals } from "./pages/AdminSupplierApprovals";
import { FacebookAds } from "./pages/FacebookAds";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorBoundary />,
    children: [
      // Public routes
      { index: true, Component: Landing },
      { path: "onboarding-kunde", Component: OnboardingKunde },
      { path: "logg-inn", Component: Login },
      { path: "leverandør-logg-inn", Component: SupplierLogin },
      { path: "registrer", Component: Signup },
      { path: "registrering", Component: Registration },
      { path: "pilot", Component: Pilot },
      { path: "priser", Component: Pricing },
      { path: "admin", Component: AdminPanel },
      { path: "admin/invitasjoner", Component: AdminInvites },
      { path: "admin/e-post-editor", Component: EmailTemplateEditor },
      { path: "admin/leverandør-godkjenninger", Component: AdminSupplierApprovals },
      { path: "facebook-ressurser", Component: FacebookAssets },
      { path: "facebook-annonsorer", Component: FacebookAds },
      { path: "logo-nedlasting", Component: LogoDownload },
      { path: "privacy-policy", Component: PrivacyPolicy },
      { path: "vilkår-for-bruk", Component: TermsOfService },
      { path: "gdpr-innstillinger", Component: GDPRSettings },
      { path: "admin-chat-panel", Component: AdminChatPanel },
      
      // Protected routes - Customer only
      { 
        path: "opprett-forespørsel", 
        element: <ProtectedRoute requireRole="customer"><CreateRequest /></ProtectedRoute> 
      },
      { 
        path: "mine-forespørsler", 
        element: <ProtectedRoute requireRole="customer"><MyRequests /></ProtectedRoute> 
      },
      { 
        path: "dashboard", 
        element: <ProtectedRoute requireRole="customer"><CustomerDashboard /></ProtectedRoute> 
      },
      { 
        path: "forespørsel/:id", 
        element: <ProtectedRoute requireRole="customer"><JobDetails /></ProtectedRoute> 
      },
      { 
        path: "godkjenn-arbeid", 
        element: <ProtectedRoute requireRole="customer"><JobApproval /></ProtectedRoute> 
      },
      { 
        path: "kunde/:id", 
        element: <ProtectedRoute requireRole="customer"><CustomerProfile /></ProtectedRoute> 
      },
      { 
        path: "rediger-kundeprofil", 
        element: <ProtectedRoute requireRole="customer"><EditCustomerProfile /></ProtectedRoute> 
      },
      { 
        path: "abonnement-innstillinger", 
        element: <ProtectedRoute requireRole="customer"><SubscriptionSettings /></ProtectedRoute> 
      },
      
      // Protected routes - Supplier only
      { 
        path: "leverandør-dashboard", 
        element: <ProtectedRoute requireRole="supplier"><SupplierDashboard /></ProtectedRoute> 
      },
      { 
        path: "tilgjengelige-jobber", 
        element: <ProtectedRoute requireRole="supplier"><AvailableJobs /></ProtectedRoute> 
      },
      { 
        path: "bygg-tilbud/:jobId", 
        element: <ProtectedRoute requireRole="supplier"><OfferBuilderRouter /></ProtectedRoute> 
      },
      { 
        path: "bygg-tilbud-pro/:jobId", 
        element: <ProtectedRoute requireRole="supplier"><OfferBuilder /></ProtectedRoute> 
      },
      { 
        path: "mine-tilbud", 
        element: <ProtectedRoute requireRole="supplier"><MyOffers /></ProtectedRoute> 
      },
      { 
        path: "leverandør/:id", 
        element: <ProtectedRoute requireRole="supplier"><SupplierProfile /></ProtectedRoute> 
      },
      { 
        path: "rediger-profil", 
        element: <ProtectedRoute requireRole="supplier"><EditSupplierProfile /></ProtectedRoute> 
      },
      { 
        path: "test-offer-builder", 
        element: <ProtectedRoute requireRole="supplier"><TestOfferBuilder /></ProtectedRoute> 
      },
      
      // Protected routes - Any authenticated user
      { 
        path: "meldinger", 
        element: <ProtectedRoute><Messages /></ProtectedRoute> 
      },
      { 
        path: "varslinger", 
        element: <ProtectedRoute><NotificationCenter /></ProtectedRoute> 
      },
      { 
        path: "varslinger/innstillinger", 
        element: <ProtectedRoute><NotificationPreferences /></ProtectedRoute> 
      },
      
      // 404 catch-all route - must be last
      { path: "*", Component: NotFound },
    ],
  },
]);