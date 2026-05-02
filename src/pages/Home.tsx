import React from 'react';
import { motion } from 'motion/react';
import { Activity, Shield, Cpu, Box, CheckCircle } from 'lucide-react';

const Home = () => {
  const stats = [
    { label: 'Verified Docs', value: '1,248', icon: Shield, color: 'text-dash-accent' },
    { label: 'Avg. Time', value: '0.42s', icon: Activity, color: 'text-dash-success' },
    { label: 'Network Gas', value: '12 Gwei', icon: Cpu, color: 'text-purple-600' },
  ];

  const registryData = [
    { entity: 'University of Oxford', hash: '0xc4a2...3f1d', authority: 'Oxford-Eth-01', status: 'VERIFIED' },
    { entity: 'Google Cloud Certs', hash: '0x88f1...99e2', authority: 'Google-Main', status: 'VERIFIED' },
    { entity: 'CFA Institute', hash: '0x2d11...bb5a', authority: 'CFA-Vault-3', status: 'VERIFIED' },
    { entity: 'MIT Professional', hash: '0x71c5...44d9', authority: 'MIT-Gate-01', status: 'VERIFIED' },
    { entity: 'Standard Chartered', hash: '0x9a32...ff01', authority: 'SC-Fin-Reg', status: 'VERIFIED' },
    { entity: 'AWS Training', hash: '0x12b5...ee2c', authority: 'AWS-Auth-V2', status: 'VERIFIED' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="dash-card">
             <div className="flex justify-between items-start mb-2">
                <span className="text-[11px] font-bold text-dash-muted uppercase tracking-wider">{stat.label}</span>
                <stat.icon size={14} className={stat.color} />
             </div>
             <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Main Grid area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 dash-card">
          <div className="dash-title">
            <span>Active Registry View</span>
            <span className="text-[11px] font-normal text-dash-accent">Refreshed 2s ago</span>
          </div>

          <table className="dash-grid">
            <thead>
              <tr>
                <th>Entity</th>
                <th>Asset Hash</th>
                <th>Authority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {registryData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors cursor-default">
                  <td className="font-medium">{row.entity}</td>
                  <td className="font-mono text-dash-accent">{row.hash}</td>
                  <td>{row.authority}</td>
                  <td>
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-green-50 text-dash-success text-[10px] font-bold">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="dash-card">
            <div className="dash-title">Network Integrity</div>
            <div className="space-y-4">
               <div className="p-4 bg-gray-50 rounded-lg space-y-1">
                 <p className="text-[10px] font-bold text-dash-muted uppercase">Protocol</p>
                 <p className="text-[13px] font-semibold">Polygon PoS (Amoy)</p>
               </div>
               <div className="p-4 bg-gray-50 rounded-lg space-y-1">
                 <p className="text-[10px] font-bold text-dash-muted uppercase">Finality</p>
                 <p className="text-[13px] font-semibold">~2.1s Institutional Avg</p>
               </div>
               <div className="p-4 bg-gray-50 rounded-lg space-y-1">
                 <p className="text-[10px] font-bold text-dash-muted uppercase">Global Nodes</p>
                 <p className="text-[13px] font-semibold">14,209 Active Validators</p>
               </div>
            </div>
          </div>

          <div className="dash-card bg-dash-accent/5 border-dash-accent/20">
             <div className="flex items-center gap-3 mb-4">
                <Box size={18} className="text-dash-accent" />
                <span className="font-bold text-[14px]">System Audit</span>
             </div>
             <p className="text-[12px] text-dash-muted leading-relaxed">
               All certificate hashes are computed locally and verified via decentralized consensus. 
               Zero-knowledge proofs coming in v1.1.0.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
