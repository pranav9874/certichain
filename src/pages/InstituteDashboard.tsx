import React, { useState } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { uploadFileToIPFS, uploadJSONToIPFS } from '../services/ipfsService';
import { getContract } from '../services/blockchainService';
import toast from 'react-hot-toast';
import { FileUp, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const InstituteDashboard = () => {
  const { account, signer, isCorrectNetwork } = useWeb3();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    studentName: '',
    courseName: '',
    studentAddress: '',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf' && !selectedFile.type.startsWith('image/')) {
        toast.error("Please upload a PDF or an Image");
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!account || !signer) return toast.error("Connect wallet first");
    if (!isCorrectNetwork) return toast.error("Connect to Polygon Amoy");
    if (!file) return toast.error("Upload a certificate file");

    setLoading(true);
    try {
      toast.loading("Uploading to IPFS...", { id: 'mint' });
      const ipfsHash = await uploadFileToIPFS(file);
      
      const metadata = {
        name: `Certificate: ${formData.courseName}`,
        description: `Certificate for ${formData.courseName} issued to ${formData.studentName}`,
        image: `ipfs://${ipfsHash}`,
        attributes: [
          { trait_type: "Student Name", value: formData.studentName },
          { trait_type: "Course", value: formData.courseName },
          { trait_type: "Issuer", value: account },
          { trait_type: "Issue Date", value: new Date().toISOString() }
        ]
      };
      
      const metadataHash = await uploadJSONToIPFS(metadata);
      const tokenURI = `ipfs://${metadataHash}`;

      toast.loading("Signing transaction...", { id: 'mint' });
      const contract = getContract(signer);
      const tx = await contract.issueCertificate(
        formData.studentAddress,
        formData.studentName,
        formData.courseName,
        tokenURI,
        ipfsHash
      );

      toast.loading("Confirming on blockchain...", { id: 'mint' });
      await tx.wait();

      toast.success("Certificate Issued Successfully!", { id: 'mint' });
      setFormData({ studentName: '', courseName: '', studentAddress: '' });
      setFile(null);
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Minting failed", { id: 'mint' });
    } finally {
      setLoading(false);
    }
  };

  if (!account) {
    return (
      <div className="dash-card flex flex-col items-center justify-center py-20 text-center max-w-lg mx-auto mt-12">
        <AlertCircle size={40} className="text-dash-muted mb-4" />
        <h2 className="text-xl font-bold text-dash-ink">Institutional Access Required</h2>
        <p className="text-dash-muted text-sm mt-1">Please connect your authorized administrative wallet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 space-y-6">
        <div className="dash-card">
          <div className="dash-title">Certificate Issuance Protocol</div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">Student Name</label>
                <input
                  required
                  type="text"
                  placeholder="Legal Full Name"
                  className="dash-input"
                  value={formData.studentName}
                  onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">Course / Track</label>
                <input
                  required
                  type="text"
                  placeholder="Official Course Title"
                  className="dash-input"
                  value={formData.courseName}
                  onChange={(e) => setFormData({...formData, courseName: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">Recipient Wallet Address</label>
              <input
                required
                type="text"
                placeholder="0x..."
                className="dash-input"
                value={formData.studentAddress}
                onChange={(e) => setFormData({...formData, studentAddress: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">Digital Asset Metadata</label>
              <div className="relative border border-dashed border-dash-border rounded-lg p-10 transition-colors hover:bg-gray-50 flex flex-col items-center justify-center text-center cursor-pointer">
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                />
                {file ? (
                  <>
                    <CheckCircle2 size={24} className="text-dash-success mb-2" />
                    <span className="text-[13px] font-medium text-dash-ink">{file.name}</span>
                  </>
                ) : (
                  <>
                    <FileUp size={24} className="text-dash-muted mb-2" />
                    <span className="text-[12px] font-medium text-dash-muted">Drop local file (PDF/IMG)</span>
                  </>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="dash-btn-primary flex items-center justify-center space-x-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={16} />}
              <span>{loading ? 'Processing Node Write...' : 'Commit to Blockchain'}</span>
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="dash-card">
           <div className="dash-title">Issuance Metadata</div>
           <div className="space-y-5 text-[13px]">
              <div className="flex justify-between border-b border-gray-50 pb-3">
                 <span className="text-dash-muted">Protocol</span>
                 <span className="font-mono text-dash-accent">ERC-721-V2</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-3">
                 <span className="text-dash-muted">Storage Layer</span>
                 <span className="font-mono text-dash-accent">IPFS (Pinata)</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-3">
                 <span className="text-dash-muted">Gas Estimate</span>
                 <span className="text-dash-success">~0.002 MATIC</span>
              </div>
           </div>
        </div>

        <div className="dash-card bg-gray-50">
           <p className="text-[11px] leading-relaxed text-dash-muted">
             <strong>Security Note:</strong> Issuing a certificate is an immutable action on the Polygon blockchain. 
             Double-check the recipient address before signing the transaction.
           </p>
        </div>
      </div>
    </div>
  );
};

export default InstituteDashboard;
