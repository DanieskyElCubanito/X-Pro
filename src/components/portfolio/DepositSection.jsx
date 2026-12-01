import React from 'react';
import WebApp from '@twa-dev/sdk';
import toast from 'react-hot-toast';
import { DEFAULT_WALLETS, formatShortAddress } from '../../utils/portfolioHelpers';

export default function DepositSection({ userData, selectedNetwork, setSelectedNetwork }) {
  const currentDepositAddress =
    selectedNetwork === 'BEP20'
      ? userData?.deposit_bep20 || DEFAULT_WALLETS.BEP20
      : userData?.deposit_ton || DEFAULT_WALLETS.TON;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&data=${encodeURIComponent(
    currentDepositAddress
  )}`;

  const safeHaptic = (style = 'light') => {
    try {
      if (WebApp.HapticFeedback) WebApp.HapticFeedback.impactOccurred(style);
    } catch (e) {}
  };

  const handleCopyAddress = () => {
    safeHaptic('light');
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(currentDepositAddress);
    }
    toast.success(`Dirección ${selectedNetwork === 'BEP20' ? 'USDT (BEP20)' : 'GRAM / TON'} copiada`, {
      style: { background: '#111C2E', color: '#22D3EE', border: '1px solid #22D3EE' }
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          type="button"
          onClick={() => {
            safeHaptic('light');
            setSelectedNetwork('BEP20');
          }}
          style={{
            background:
              selectedNetwork === 'BEP20'
                ? 'linear-gradient(90deg, #06B6D4 0%, #22D3EE 100%)'
                : '#0F172A',
            color: selectedNetwork === 'BEP20' ? '#06101C' : '#CBD5E1',
            border: selectedNetwork === 'BEP20' ? 'none' : '1px solid #1E293B',
            borderRadius: '999px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: '800',
            cursor: 'pointer',
            boxShadow: selectedNetwork === 'BEP20' ? '0 0 16px rgba(34, 211, 238, 0.35)' : 'none'
          }}
        >
          USDT (BEP20)
        </button>

        <button
          type="button"
          onClick={() => {
            safeHaptic('light');
            setSelectedNetwork('TON');
          }}
          style={{
            background:
              selectedNetwork === 'TON'
                ? 'linear-gradient(90deg, #06B6D4 0%, #22D3EE 100%)'
                : '#0F172A',
            color: selectedNetwork === 'TON' ? '#06101C' : '#CBD5E1',
            border: selectedNetwork === 'TON' ? 'none' : '1px solid #1E293B',
            borderRadius: '999px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: '800',
            cursor: 'pointer',
            boxShadow: selectedNetwork === 'TON' ? '0 0 16px rgba(34, 211, 238, 0.35)' : 'none'
          }}
        >
          GRAM/TON
        </button>
      </div>

      <div
        style={{
          background: 'linear-gradient(180deg, #102033 0%, #0B1322 100%)',
          border: '1px solid #1E324A',
          borderRadius: '20px',
          padding: '20px 16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px'
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)'
          }}
        >
          <img
            src={qrUrl}
            alt={`QR ${selectedNetwork}`}
            style={{ width: '176px', height: '176px', display: 'block', borderRadius: '8px' }}
          />
        </div>

        <div
          style={{
            width: '100%',
            backgroundColor: '#0B1220',
            border: '1px solid #243247',
            borderRadius: '12px',
            padding: '8px 10px 8px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px'
          }}
        >
          <span
            title={currentDepositAddress}
            style={{
              fontSize: '13px',
              fontWeight: '700',
              color: '#E2E8F0',
              fontFamily: 'monospace'
            }}
          >
            {formatShortAddress(currentDepositAddress)}
          </span>

          <button
            type="button"
            onClick={handleCopyAddress}
            style={{
              background: 'linear-gradient(90deg, #06B6D4 0%, #22D3EE 100%)',
              color: '#06101C',
              border: 'none',
              borderRadius: '999px',
              padding: '6px 14px',
              fontSize: '12px',
              fontWeight: '800',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            Copiar
          </button>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '14px', fontWeight: '800', color: '#F8FAFC', marginBottom: '4px' }}>
            Monto Mínimo: $1 USD
          </div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#CBD5E1' }}>
            ⚡ <span style={{ color: '#22D3EE', fontWeight: '700' }}>¡Todo depósito se invierte automáticamente!</span>
          </div>
        </div>

        <div
          style={{
            width: '100%',
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid #1E293B',
            borderRadius: '14px',
            padding: '12px',
            fontSize: '12px',
            color: '#CBD5E1',
            lineHeight: '1.45',
            textAlign: 'left'
          }}
        >
          {selectedNetwork === 'BEP20'
            ? 'Envía solo USDT (BEP20) a esta dirección. Los fondos se acreditarán automáticamente después de la confirmación de la red.'
            : 'Envía solo GRAM o TON a esta dirección. Los fondos se acreditarán automáticamente después de la confirmación de la red.'}
        </div>
      </div>
    </div>
  );
}
