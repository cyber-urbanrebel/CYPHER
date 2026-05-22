import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import MarketsPage from './pages/MarketsPage';
import TradePage from './pages/TradePage';
import PortfolioPage from './pages/PortfolioPage';
import EarnPage from './pages/EarnPage';
import AIAdvisorPage from './pages/AIAdvisorPage';
import CopyTradingPage from './pages/CopyTradingPage';
import AlertsPage from './pages/AlertsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import KycPage from './pages/KycPage';
import WalletPage from './pages/WalletPage';
import ProofOfReservesPage from './pages/ProofOfReservesPage';
import MoodIndexPage from './pages/MoodIndexPage';
import GreenScorePage from './pages/GreenScorePage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/markets" element={<MarketsPage />} />
        <Route path="/trade/:pair" element={<TradePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/earn" element={<EarnPage />} />
        <Route path="/ai-advisor" element={<AIAdvisorPage />} />
        <Route path="/copy-trading" element={<CopyTradingPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/kyc" element={<KycPage />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/proof-of-reserves" element={<ProofOfReservesPage />} />
        <Route path="/mood-index" element={<MoodIndexPage />} />
        <Route path="/green-score" element={<GreenScorePage />} />
      </Routes>
    </Layout>
  );
}

export default App;
