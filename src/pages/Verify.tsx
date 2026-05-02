import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { getContract } from '../services/blockchainService';
import { formatDate } from '../lib/utils';
import { CheckCircle, XCircle, Search, ShieldCheck, Loader2, Link2, FileSearch } from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

const Verify = () => {
  const [searchParams] = useSearchParams();
  const { provider } = useWeb3();
  const [certId, setCertId] = useState(searchParams.get('id') || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const verifyCertificate = async (idToVerify: string) => {
    if (!idToVerify) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const contract = getContract(provider || new (window as any).ethers.JsonRpcProvider("https://rpc-amoy.polygon.technology"));
      const cert = await contract.getCertificate(idToVerify);
      
      setResult({
        ...cert,
        status: 'valid',
        id: idToVerify
      });
      toast.success("Cryptography Validated");
    } catch (err: any) {
      console.error(err);
      setError(err.message.includes("Certificate does not exist") ? "Invalid Token ID" : "Verification Error");
      setResult({ status: 'invalid' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const idFromUrl = searchParams.get('id');
    if (idFromUrl) {
      verifyCertificate(idFromUrl);
    }
  }, [searchParams]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
      <div className="space-y-6">
        <div className="dash-card">
          <div className="dash-title">Direct Oracle Verification</div>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">Certificate Hash / ID</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dash-muted" size={14} />
                <input
                  type="text"
                  placeholder="e.g. 0, 1, 2..."
                  className="dash-input pl-10"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && verifyCertificate(certId)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">Issuer Public Key (Optional)</label>
              <input
                type="text"
                placeholder="0x..."
                className="dash-input"
              />
            </div>

            <button
              onClick={() => verifyCertificate(certId)}
              disabled={loading || !certId}
              className="dash-btn-primary flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
              <span>Validate on Polygon</span>
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-dash-border">
             <div className="p-8 border border-dashed border-dash-border rounded-lg text-center bg-gray-50/50">
                <FileSearch size={24} className="mx-auto text-dash-muted mb-2" />
                <p className="text-[13px] font-semibold">Drop local file</p>
                <p className="text-[11px] text-dash-muted mt-1">Compare local metadata against chain consensus</p>
             </div>
          </div>
        </div>

        <div className="p-4 bg-dash-sidebar text-white/50 text-[11px] rounded-lg leading-relaxed">
           <strong>Security Note:</strong> Verification results are mathematically proven by the network consensus. 
           Always ensure the issuer key matches official institutional sources.
        </div>
      </div>

      <div className="space-y-6">
        {result ? (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="dash-card h-full"
          >
            {result.status === 'valid' ? (
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-50 text-dash-success rounded-xl flex items-center justify-center">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-dash-success uppercase tracking-widest">Status: Authentic</div>
                    <h3 className="text-xl font-bold text-dash-ink">Credential Validated</h3>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-5 bg-gray-50 rounded-lg space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold text-dash-muted uppercase tracking-wider mb-1">Holder</p>
                        <p className="text-[13px] font-semibold">{result.studentName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-dash-muted uppercase tracking-wider mb-1">ID</p>
                        <p className="text-[13px] font-mono text-dash-accent">#{result.id}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-dash-muted uppercase tracking-wider mb-1">Course / Certificate</p>
                      <p className="text-[14px] font-bold">{result.courseName}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <div className="flex justify-between items-center text-[12px] border-b border-gray-100 pb-2">
                        <span className="text-dash-muted">Issue Date</span>
                        <span className="font-semibold">{formatDate(result.issueDate)}</span>
                     </div>
                     <div className="flex justify-between items-center text-[12px] border-b border-gray-100 pb-2">
                        <span className="text-dash-muted">Authority</span>
                        <span className="font-mono text-dash-accent">{result.issuer.substring(0, 16)}...</span>
                     </div>
                     <div className="flex justify-between items-center text-[12px]">
                        <span className="text-dash-muted">Storage Hash</span>
                        <a 
                          href={`https://ipfs.io/ipfs/${result.ipfsHash}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="font-mono text-dash-accent hover:underline flex items-center gap-1"
                        >
                          ipfs://{result.ipfsHash.substring(0, 8)}... <Link2 size={12} />
                        </a>
                     </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-20">
                <XCircle size={48} className="text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-dash-ink">Validation Failed</h3>
                <p className="text-dash-muted text-sm mt-1">{error || "No record found on chain."}</p>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="dash-card h-full flex flex-col items-center justify-center text-center opacity-40 border-dashed">
             <ShieldCheck size={40} className="text-dash-muted mb-4" />
             <p className="text-[13px] font-medium text-dash-muted">Awaiting verification parameters...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Verify;
