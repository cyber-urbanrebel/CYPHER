const { ethers } = require('ethers');

const verifyDepositTransaction = async ({ providerUrl, txHash, expectedTo, minValueEth = 0 }) => {
  const provider = new ethers.JsonRpcProvider(providerUrl);
  const receipt = await provider.getTransactionReceipt(txHash);
  if (!receipt || receipt.status !== 1) {
    return { valid: false, reason: 'Transaction not confirmed' };
  }

  const tx = await provider.getTransaction(txHash);
  const value = Number(ethers.formatEther(tx.value));
  const toMatch = tx.to?.toLowerCase() === expectedTo.toLowerCase();
  const enoughValue = value >= Number(minValueEth);

  return {
    valid: Boolean(toMatch && enoughValue),
    to: tx.to,
    value,
    confirmations: receipt.confirmations,
  };
};

module.exports = { verifyDepositTransaction };
