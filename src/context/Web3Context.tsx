import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';

interface Web3ContextType {
  account: string | null;
  chainId: string | null;
  isConnecting: boolean;
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  isCorrectNetwork: boolean;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

const AMOY_CHAIN_ID = "0x" + Number(import.meta.env.VITE_NETWORK_ID || 80002).toString(16);

export const Web3Provider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);

  const checkNetwork = useCallback(async (p: ethers.BrowserProvider) => {
    const network = await p.getNetwork();
    const currentChainId = "0x" + network.chainId.toString(16);
    setChainId(currentChainId);
    
    if (currentChainId !== AMOY_CHAIN_ID) {
      toast.error("Please switch to Polygon Amoy Testnet");
    }
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) {
      toast.error("MetaMask not found!");
      return;
    }

    try {
      setIsConnecting(true);
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send("eth_requestAccounts", []);
      const s = await browserProvider.getSigner();
      
      setProvider(browserProvider);
      setSigner(s);
      setAccount(accounts[0]);
      await checkNetwork(browserProvider);
      
      toast.success("Wallet Connected!");
    } catch (error) {
      console.error(error);
      toast.error("Connection failed");
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setSigner(null);
    setProvider(null);
    toast.success("Wallet Disconnected");
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length > 0) setAccount(accounts[0]);
        else disconnectWallet();
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, []);

  return (
    <Web3Context.Provider value={{
      account,
      chainId,
      isConnecting,
      provider,
      signer,
      connectWallet,
      disconnectWallet,
      isCorrectNetwork: chainId === AMOY_CHAIN_ID
    }}>
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) throw new Error("useWeb3 must be used within Web3Provider");
  return context;
};
