import { motion } from 'framer-motion';
import PageShell from '../components/PageShell';

function LandingPage() {
  return (
    <PageShell title="CYPHER Exchange">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        Binance-like crypto exchange with real-time markets, advanced trading, AI insights, and Web3 integration.
      </motion.p>
    </PageShell>
  );
}

export default LandingPage;
