/**
 * @file This file handles interactions with the IPFS network.
 * It is responsible for fetching media assets (like images and videos)
 * from IPFS, initially via a public gateway. The structure is designed
 * to later support a direct IPFS client node.
 */

import axios from 'axios';

// Using a public IPFS gateway for now. This should be moved to a config file.
const IPFS_GATEWAY = 'https://ipfs.io/ipfs/';

/**
 * Constructs the full URL for an IPFS hash (CID).
 *
 * @param cid - The Content Identifier (hash) of the IPFS resource.
 * @returns The full HTTP URL to access the resource via the gateway.
 */
export const getIpfsUrl = (cid: string): string => {
  return `${IPFS_GATEWAY}${cid}`;
};

/**
 * A placeholder function to demonstrate fetching data from an IPFS URL.
 *
 * @param cid - The Content Identifier (hash) of the IPFS resource.
 * @returns A promise that resolves with the fetched data.
 */
export const fetchFromIpfs = async (cid: string) => {
  try {
    const url = getIpfsUrl(cid);
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching data from IPFS:', error);
    throw error;
  }
};