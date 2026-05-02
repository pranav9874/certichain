// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CertiChain
 * @dev Decentralized Certificate Verification System using ERC721
 */
contract CertiChain is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    struct Certificate {
        string studentName;
        string courseName;
        uint256 issueDate;
        string ipfsHash;
        address issuer;
    }

    mapping(uint256 => Certificate) public certificates;

    event CertificateIssued(
        uint256 indexed tokenId,
        address indexed student,
        string courseName,
        string ipfsHash
    );

    constructor(address initialOwner) ERC721("CertiChain", "CERT") Ownable(initialOwner) {}

    /**
     * @dev Mints a new certificate NFT
     * @param student The wallet address of the student
     * @param studentName Name of the student
     * @param courseName Name of the course
     * @param tokenURI IPFS link to the metadata JSON
     * @param ipfsHash Direct IPFS hash of the certificate PDF/Image
     */
    function issueCertificate(
        address student,
        string memory studentName,
        string memory courseName,
        string memory tokenURI,
        string memory ipfsHash
    ) public onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(student, tokenId);
        _setTokenURI(tokenId, tokenURI);

        certificates[tokenId] = Certificate({
            studentName: studentName,
            courseName: courseName,
            issueDate: block.timestamp,
            ipfsHash: ipfsHash,
            issuer: msg.sender
        });

        emit CertificateIssued(tokenId, student, courseName, ipfsHash);
        return tokenId;
    }

    /**
     * @dev Returns certificate details for verification
     */
    function getCertificate(uint256 tokenId) public view returns (Certificate memory) {
        require(_ownerOf(tokenId) != address(0), "Certificate does not exist");
        return certificates[tokenId];
    }
}
