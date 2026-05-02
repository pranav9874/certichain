import React, { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { getContract, formatAddress } from '../services/blockchainService';
import { formatDate } from '../lib/utils';
import { ExternalLink, QrCode, Search, Award, RefreshCw } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

interface Certificate {
  tokenId: string;
  studentName: string;
  courseName: string;
  issueDate: bigint;
  ipfsHash: string;
  issuer: string;
}

const StudentDashboard = () => {
  const { account, provider } = useWeb3();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const fetchCerts = async () => {
    if (!account || !provider) return;
    setLoading(true);
    try {
      const contract = getContract(provider);
      const balance = await contract.balanceOf(account);
      const fetchedCerts: Certificate[] = [];

      for (let i = 0; i < Number(balance); i++) {
        const tokenId = await contract.tokenOfOwnerByIndex(account, i);
        const data = await contract.getCertificate(tokenId);
        fetchedCerts.push({
          tokenId: tokenId.toString(),
          studentName: data.studentName,
          courseName: data.courseName,
          issueDate: data.issueDate,
          ipfsHash: data.ipfsHash,
          issuer: data.issuer
        });
      }
      setCerts(fetchedCerts);
      localStorage.setItem(`certs_${account}`, JSON.stringify(fetchedCerts));
    } catch (error) {
      console.error(error);
      const cached = localStorage.getItem(`certs_${account}`);
      if (cached) {
        setCerts(JSON.parse(cached));
      } else {
        toast.error("Network error: Could not sync certificates");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCerts();
  }, [account, provider]);

  if (!account) {
    return (
      <div className="dash-card flex flex-col items-center justify-center py-20 text-center max-w-lg mx-auto mt-12">
        <Award size={40} className="text-dash-muted mb-4" />
        <h2 className="text-xl font-bold text-dash-ink">Credential Vault</h2>
        <p className="text-dash-muted text-sm mt-1">Connect your wallet to retrieve your verified achievements.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="dash-card">
        <div className="dash-title">
          <span>Asset Inventory</span>
          <button 
             onClick={fetchCerts} 
             disabled={loading}
             className="text-dash-accent hover:underline flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider"
          >
            <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
            Synchronize
          </button>
        </div>

        {loading ? (
           <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="h-10 bg-gray-50 rounded animate-pulse" />)}
           </div>
        ) : certs.length === 0 ? (
          <div className="py-12 text-center text-dash-muted italic text-[13px]">
            No cryptographic signatures found for this address.
          </div>
        ) : (
          <table className="dash-grid">
            <thead>
              <tr>
                <th>Token ID</th>
                <th>Course / Achievement</th>
                <th>Issued On</th>
                <th>Verification</th>
              </tr>
            </thead>
            <tbody>
              {certs.map((cert) => (
                <tr key={cert.tokenId} className="hover:bg-gray-50 transition-colors cursor-pointer group" onClick={() => setSelectedCert(cert)}>
                  <td className="font-mono text-dash-accent">#{cert.tokenId.padStart(4, '0')}</td>
                  <td className="font-semibold">{cert.courseName}</td>
                  <td className="text-dash-muted">{formatDate(cert.issueDate)}</td>
                  <td>
                     <span className="text-[11px] font-bold text-dash-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        VIEW METADATA →
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-dash-sidebar/60 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`cert-${selectedCert.tokenId}`}
              className="relative bg-white w-full max-w-md rounded-xl overflow-hidden shadow-2xl border border-dash-border"
            >
              <div className="bg-dash-sidebar p-6 text-white">
                 <p className="text-[10px] font-bold text-dash-accent uppercase tracking-[2px] mb-1">Asset Verified</p>
                 <h2 className="text-xl font-bold">{selectedCert.courseName}</h2>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-bold text-dash-muted uppercase tracking-wider mb-1">Holder</p>
                        <p className="text-[13px] font-semibold">{selectedCert.studentName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-dash-muted uppercase tracking-wider mb-1">Authority</p>
                        <p className="text-[12px] font-mono text-dash-accent">{formatAddress(selectedCert.issuer)}</p>
                      </div>
                   </div>
                   <div className="bg-gray-50 p-3 rounded-lg border border-dash-border flex flex-col items-center">
                     <QRCodeSVG 
                       value={`${window.location.origin}/verify?id=${selectedCert.tokenId}`}
                       size={80}
                       includeMargin={false}
                     />
                     <p className="text-[9px] font-bold text-dash-muted mt-2">NFT ID #{selectedCert.tokenId}</p>
                   </div>
                </div>

                <div className="flex gap-3">
                   <a
                     href={`https://ipfs.io/ipfs/${selectedCert.ipfsHash}`}
                     target="_blank"
                     rel="noreferrer"
                     className="flex-1 bg-dash-sidebar text-white px-4 py-2.5 rounded-md text-center font-semibold text-[12px] hover:brightness-125 transition-all flex items-center justify-center gap-2"
                   >
                     <ExternalLink size={14} />
                     Asset Link
                   </a>
                   <button
                     onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/verify?id=${selectedCert.tokenId}`);
                        toast.success("ID recorded to clipboard");
                     }}
                     className="flex-1 bg-white border border-dash-border text-dash-ink px-4 py-2.5 rounded-md font-semibold text-[12px] hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                   >
                     <QrCode size={14} className="text-dash-accent" />
                     Share ID
                   </button>
                </div>
              </div>

              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 text-white/50 hover:text-white p-2 transition-colors font-bold"
              >
                ✕
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentDashboard;
