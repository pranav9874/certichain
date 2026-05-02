import { ethers } from 'ethers';

// ABI for CertiChain (subset for basic functionality)
// In a real project, this would be imported from artifacts/contracts/CertiChain.sol/CertiChain.json
export const CERTI_CHAIN_ABI = [
  "function issueCertificate(address student, string studentName, string courseName, string tokenURI, string ipfsHash) public returns (uint256)",
  "function getCertificate(uint256 tokenId) public view returns (tuple(string studentName, string courseName, uint256 issueDate, string ipfsHash, address issuer))",
  "function owner() public view returns (address)",
  "function balanceOf(address owner) public view returns (uint256)",
  "function tokenOfOwnerByIndex(address owner, uint256 index) public view returns (uint256)",
  "function tokenURI(uint256 tokenId) public view returns (string)",
  "event CertificateIssued(uint256 indexed tokenId, address indexed student, string courseName, string ipfsHash)"
];

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

export const getContract = (signerOrProvider: ethers.Signer | ethers.Provider) => {
  return new ethers.Contract(CONTRACT_ADDRESS, CERTI_CHAIN_ABI, signerOrProvider);
};

export const formatAddress = (address: string) => {
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};
