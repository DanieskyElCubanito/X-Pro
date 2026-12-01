import React, { useState } from 'react';
import WebApp from '@twa-dev/sdk';
import toast from 'react-hot-toast';
import { botApi } from '../../api/botApi';
import { formatUsd } from '../../utils/portfolioHelpers';

export default function WithdrawSection({
  userData,
  availableBalance,
  withdrawNetwork,
  setWithdrawNetwork,
  amount,
  setAmount,
  onUpdate
}) {
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const numericAmount = parseFloat(amount) || 0;

  const safeHaptic = (style = 'light') => {
    try {
      if (WebApp.HapticFeedback) WebApp.HapticFeedback.impactOccurred(style);
    } catch (e) {}
  };

  const handlePasteAddress = async () => {
    safeHaptic('light');
    try {
      if (navigator?.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          setWithdrawAddress(text.trim());
          toast.success('Dirección pegada', {
            style: { background: '#111C2E', color: '#22D3EE', border: '1px solid #22D3EE' }
          });
          return;
        }
      }
    } catch (e) {}

    toast('Toca el campo y pega tu dirección manualmente', {
      style: { background: '#111C2E', color: '#CBD5E1', border: '1px solid #243247' }
    });
  };

  const handleMaxAmount = () => {
    safeHaptic('light');
    if (availableBalance <= 0) {
      return toast.error('No tienes saldo disponible', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    }
    setAmount(availableBalance.toFixed(2));
  };

  const handleConfirmWithdraw = async (e) => {
    e.preventDefault();
    if (numericAmount < 1) {
      safeHaptic('heavy');
      return toast.error('El monto mínimo de retiro es $1 USD', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    }
    if (numericAmount > availableBalance) {
      safeHaptic('heavy');
      return toast.error('Saldo disponible insuficiente', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    }
    if (!withdrawAddress.trim()) {
      safeHaptic('heavy');
      return toast.error('Ingresa tu dirección de billetera para retirar', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    }

    setLoading(true);
    safeHaptic('medium');

    try {
      const payload = {
        user_id: userData?.id,
        amount: numericAmount,
        network: withdrawNetwork,
        address: withdrawAddress.trim()
      };

      if (botApi?.requestWithdraw) {
        await botApi.requestWithdraw(payload);
      }

      toast.success('Retiro confirmado y enviado a procesamiento', {
        style: { background: '#111C2E', color: '#22D3EE', border: '1px solid #22D3EE' }
      });
      setAmount('');
      setWithdrawAddress('');
      if (onUpdate) onUpdate();
    } catch (err) {
      toast.error('Error al procesar el retiro.', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleConfirmWithdraw} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        style={{
          background: 'linear-gradient(180deg, #102033 0%, #0B1322 100%)',
          border: '1px solid #1E324A',
          borderRadius: '18px',
          padding: '16px',
          textAlign: 'center'
        }}
      >
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#CBD5E1', marginBottom: '4px' }}>
          Saldo Disponible:
        </div>
        <div style={{ fontSize: '30px', fontWeight: '800', color: '#22D3EE', letterSpacing: '-0.5px' }}>
          ${formatUsd(availableBalance)}{' '}
          <span style={{ fontSize: '16px', fontWeight: '800' }}>USD</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          type="button"
          onClick={() => {
            safeHaptic('light');
            setWithdrawNetwork('BEP20');
          }}
          style={{
            background:
              withdrawNetwork === 'BEP20'
                ? 'linear-gradient(90deg, #06B6D4 0%, #22D3EE 100%)'
                : '#0F172A',
            color: withdrawNetwork === 'BEP20' ? '#06101C' : '#CBD5E1',
            border: withdrawNetwork === 'BEP20' ? 'none' : '1px solid #1E293B',
            borderRadius: '999px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: '800',
            cursor: 'pointer',
            boxShadow: withdrawNetwork === 'BEP20' ? '0 0 16px rgba(34, 211, 238, 0.35)' : 'none'
          }}
        >
          USDT (BEP20)
        </button>

        <button
          type="button"
          onClick={() => {
            safeHaptic('light');
            setWithdrawNetwork('TON');
          }}
          style={{
            background:
              withdrawNetwork === 'TON'
                ? 'linear-gradient(90deg, #06B6D4 0%, #22D3EE 100%)'
                : '#0F172A',
            color: withdrawNetwork === 'TON' ? '#06101C' : '#CBD5E1',
            border: withdrawNetwork === 'TON' ? 'none' : '1px solid #1E293B',
            borderRadius: '999px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: '800',
            cursor: 'pointer',
            boxShadow: withdrawNetwork === 'TON' ? '0 0 16px rgba(34, 211, 238, 0.35)' : 'none'
          }}
        >
          GRAM/TON
        </button>
      </div>

      <div
        style={{
          backgroundColor: '#0F172A',
          border: '1px solid #1E293B',
          borderRadius: '18px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', color: '#E2E8F0', display: 'block', marginBottom: '8px' }}>
            Dirección de Billetera
          </label>
          <div
            style={{
              backgroundColor: '#0B1220',
              border: '1px solid #243247',
              borderRadius: '12px',
              padding: '6px 8px 6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px'
            }}
          >
            <input
              type="text"
              placeholder={withdrawNetwork === 'BEP20' ? '0x71C...3a9f' : 'EQ... o UQ...'}
              value={withdrawAddress}
              onChange={(e) => setWithdrawAddress(e.target.value)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#F8FAFC',
                fontSize: '14px',
                fontWeight: '600',
                minWidth: 0
              }}
            />
            <button
              type="button"
              onClick={handlePasteAddress}
              style={{
                background: 'none',
                border: 'none',
                color: '#22D3EE',
                fontSize: '13px',
                fontWeight: '800',
                cursor: 'pointer',
                padding: '6px 8px',
                flexShrink: 0
              }}
            >
              Pegar
            </button>
          </div>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', color: '#E2E8F0', display: 'block', marginBottom: '8px' }}>
            Monto a Retirar
          </label>
          <div
            style={{
              backgroundColor: '#0B1220',
              border: '1px solid #243247',
              borderRadius: '12px',
              padding: '6px 8px 6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px'
            }}
          >
            <input
              type="number"
              step="0.01"
              min="1"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#F8FAFC',
                fontSize: '16px',
                fontWeight: '700',
                minWidth: 0
              }}
            />
            <button
              type="button"
              onClick={handleMaxAmount}
              style={{
                backgroundColor: '#0891B2',
                color: '#FFFFFF',
                border: '1px solid #22D3EE',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: '800',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              MAX
            </button>
          </div>
          <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px' }}>
            Monto mínimo: $1 USD
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          width: '100%',
          background: 'linear-gradient(90deg, #06B6D4 0%, #22D3EE 100%)',
          color: '#06101C',
          border: 'none',
          borderRadius: '999px',
          padding: '15px 20px',
          fontSize: '15px',
          fontWeight: '800',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.7 : 1,
          boxShadow: '0 0 22px rgba(34, 211, 238, 0.35)'
        }}
      >
        {loading ? 'Procesando...' : 'Confirmar Retiro'}
      </button>
    </form>
  );
}
