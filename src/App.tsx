import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { DashboardLayout } from './components/DashboardLayout';
import { HomePage } from './pages/HomePage';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { CalendarPage } from './pages/dashboard/CalendarPage';
import { AnalyticsPage } from './pages/dashboard/AnalyticsPage';
import { ForumPage } from './pages/dashboard/ForumPage';
import { ActivitiesPage } from './pages/dashboard/ActivitiesPage';
import { ConcernsPage } from './pages/dashboard/ConcernsPage';
import { PollsPage } from './pages/dashboard/PollsPage';
import { MeetingsPage } from './pages/dashboard/MeetingsPage';
import { AreaIssuesPage } from './pages/dashboard/AreaIssuesPage';
import { DevelopmentPage } from './pages/dashboard/DevelopmentPage';
import { SuggestionsPage } from './pages/dashboard/SuggestionsPage';
import { DonationsPage } from './pages/dashboard/DonationsPage';
import { TeamPage } from './pages/dashboard/TeamPage';
import { AuthProvider } from './context/AuthContext';
import './i18n';

function AreaDashboard({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <DashboardLayout>{children}</DashboardLayout>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#0f172a]">
          <Routes>
            <Route path="/" element={<><Header /><HomePage /></>} />
            <Route path="/area/:regionId/:localAreaId" element={<AreaDashboard><DashboardHome /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/calendar" element={<AreaDashboard><CalendarPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/analytics" element={<AreaDashboard><AnalyticsPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/forum" element={<AreaDashboard><ForumPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/activities" element={<AreaDashboard><ActivitiesPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/concerns" element={<AreaDashboard><ConcernsPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/polls" element={<AreaDashboard><PollsPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/meetings" element={<AreaDashboard><MeetingsPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/area-issues" element={<AreaDashboard><AreaIssuesPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/development" element={<AreaDashboard><DevelopmentPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/future-plans" element={<AreaDashboard><SuggestionsPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/donations" element={<AreaDashboard><DonationsPage /></AreaDashboard>} />
            <Route path="/area/:regionId/:localAreaId/team" element={<AreaDashboard><TeamPage /></AreaDashboard>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
