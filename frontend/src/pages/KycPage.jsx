import { useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../lib/api';

function KycPage() {
  const [status, setStatus] = useState('No file uploaded');

  const onUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('document', file);
    const { data } = await api.post('/kyc/upload', formData);
    setStatus(`Uploaded: ${data.originalname || data.filename}`);
  };

  return (
    <PageShell title="KYC">
      <input type="file" onChange={onUpload} />
      <p>{status}</p>
    </PageShell>
  );
}

export default KycPage;
