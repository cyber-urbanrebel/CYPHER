import { useState } from 'react';
import { ethers } from 'ethers';
import EthereumProvider from '@walletconnect/ethereum-provider';
import PageShell from '../components/PageShell';
import api from '../lib/api';

function WalletPage() {
  const [wallet, setWallet] = useState('');
  const [status, setStatus] = useState('');

  const connectMetamask = async () => {
    if (!window.ethereum) {
      setStatus('MetaMask not found');
      return;
    }
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    setWallet(await signer.getAddress());
  };

  const connectWalletConnect = async () => {
    const provider = await EthereumProvider.init({
      projectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'demo-project-id',
      chains: [1],
      optionalChains: [11155111],
      showQrModal: true,
    });
    await provider.connect();
    const accounts = provider.accounts || [];
    if (accounts[0]) setWallet(accounts[0]);
  };

  const deposit = async () => {
    await api.post('/wallet/deposit', { asset: 'USDT', amount: 100 });
    setStatus('Deposit simulated');
  };

  return (
    <PageShell title="Wallet">
      <div className="space-y-2">
        <button className="rounded bg-indigo-500 px-3 py-2" onClick={connectMetamask} type="button">Connect MetaMask</button>
        <button className="rounded bg-sky-500 px-3 py-2" onClick={connectWalletConnect} type="button">Connect WalletConnect</button>
        <button className="rounded bg-emerald-500 px-3 py-2 text-slate-950" onClick={deposit} type="button">Simulate Deposit</button>
      </div>
      <p>Connected wallet: {wallet || 'none'}</p>
      <p>{status}</p>
    </PageShell>
  );
}

export default WalletPage;
