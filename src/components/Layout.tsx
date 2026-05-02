import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Wallet, ChevronRight } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import Sidebar from './Sidebar';
import { formatAddress } from '../services/blockchainService';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isCorrectNetwork, account, connectWallet, isConnecting, disconnectWallet } = useWeb3();
  const location = useLocation();

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/') return 'Overview / System Status';
    if (path === '/institute') return 'Registry / Issuer Portal';
    if (path === '/student') return 'Vault / My Certificates';
    if (path === '/verify') return 'Oracle / Verification';
    return 'Dashboard';
  };

  return (
    <div className="flex h-screen overflow-hidden bg-dash-bg">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 ml-[240px]">
        {/* Header */}
        <header className="h-[72px] bg-white border-b border-dash-border flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center space-x-2 text-[14px]">
             <span className="text-dash-muted">{getBreadcrumbs().split(' / ')[0]}</span>
             <ChevronRight size={14} className="text-dash-border" />
             <span className="font-semibold">{getBreadcrumbs().split(' / ')[1]}</span>
          </div>

          <div className="flex items-center space-x-4">
            {!isCorrectNetwork && account && (
              <div className="flex items-center space-x-2 text-amber-600 px-3 py-1 bg-amber-50 rounded-full text-xs font-bold border border-amber-100">
                <AlertTriangle size={12} />
                <span>Switch Network</span>
              </div>
            )}

            {account ? (
              <button
                onClick={disconnectWallet}
                className="flex items-center space-x-3 border border-dash-border px-4 py-2 rounded-full font-mono text-[13px] hover:bg-gray-50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-dash-success shadow-[0_0_8px_rgba(7,148,85,0.4)]" />
                <span>{formatAddress(account)}</span>
              </button>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isConnecting}
                className="bg-dash-accent text-white px-5 py-2 rounded-full text-[13px] font-semibold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
              >
                <Wallet size={14} />
                <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <motion.div
             key={location.pathname}
             initial={{ opacity: 0, y: 5 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.2 }}
             className="max-w-6xl mx-auto h-full"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
