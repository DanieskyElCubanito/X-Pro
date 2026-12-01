import React, { useState } from 'react';
import WebApp from '@twa-dev/sdk';
import toast from 'react-hot-toast';
import { botApi } from '../../api/botApi';
import { formatUsd } from '../../utils/portfolioHelpers';

export default function ReinvestSection({
  userData,
  availableBalance,
  currentActiveBalance,
  amount,
  setAmount,
  onUpdate
}) {
  const [loading, setLoading] = useState(false);
  const numericAmount = parseFloat(amount) || 0;
  const estimatedNewActiveBalance = currentActiveBalance + numericAmount;

  const safeHaptic = (style = 'light') => {
    try {
      if (WebApp.HapticFeedback) WebApp.HapticFeedback.impactOccurred(style);
    } catch (e) {}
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

  const handleConfirmReinvest = async (e) => {
    e.preventDefault();
    if (numericAmount < 1) {
      safeHaptic('heavy');
      return toast.error('El monto mínimo de reinversión es $1 USD', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    }
    if (numericAmount > availableBalance) {
      safeHaptic('heavy');
      return toast.error('Supera tu saldo disponible para reinvertir', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    }

    setLoading(true);
    safeHaptic('medium');

    try {
      if (botApi?.reinvestBalance) {
        await botApi.reinvestBalance({ user_id: userData?.id, amount: numericAmount });
      }
      toast.success(`¡$${numericAmount.toFixed(2)} USD añadidos a tu Saldo Activo!`, {
        style: { background: '#111C2E', color: '#22D3EE', border: '1px solid #22D3EE' }
      });
      setAmount('');
      if (onUpdate) onUpdate();
    } catch (err) {
      toast.error('No se pudo completar la reinversión.', {
        style: { background: '#111C2E', color: '#F87171', border: '1px solid #243247' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleConfirmReinvest} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          background: 'linear-gradient(180deg, #102033 0%, #0B1322 100%)',
          border: '1px solid #1E324A',
          borderRadius: '18px',
          padding: '14px 16px',
          textAlign: 'center'
        }}
      >
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#E2E8F0', marginBottom: '4px' }}>
          Saldo Disponible para Reinvertir:
        </div>
        <div style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-0.5px' }}>
          ${formatUsd(availableBalance)}{' '}
          <span style={{ fontSize: '16px', fontWeight: '800', color: '#E2E8F0' }}>USD</span>
        </div>
      </div>

      <div
        style={{
          backgroundColor: '#0F172A',
          border: '1px solid #1E293B',
          borderRadius: '18px',
          padding: '14px 16px'
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: '800', color: '#E2E8F0', letterSpacing: '0.4px', marginBottom: '8px' }}>
          PLAN ÚNICO: 5% DIARIO
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '10px' }}>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#F8FAFC', lineHeight: '1.2' }}>Durante</div>
            <div style={{ fontSize: '26px', fontWeight: '800', color: '#22C55E', lineHeight: '1.15' }}>40 días</div>
          </div>

          <div
            style={{
              width: '104px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: '#111C2E',
              border: '1px solid #1E293B'
            }}
          />
        </div>

        <div style={{ fontSize: '12px', fontWeight: '700', color: '#E2E8F0', lineHeight: '1.45' }}>
          <div>Rendimiento Total: 200%</div>
          <div>Monto mínimo de reinversión: $1 USD</div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: '#0F172A',
          border: '1px solid #1E293B',
          borderRadius: '18px',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <label style={{ fontSize: '13px', fontWeight: '700', color: '#E2E8F0' }}>
          Monto a Reinvertir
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
              fontSize: '18px',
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

        <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1', lineHeight: '1.45', textAlign: 'center' }}>
          Resultado: Se añadirán{' '}
          <strong style={{ color: '#22D3EE' }}>${formatUsd(numericAmount)} USD</strong>{' '}
          a tu Saldo Activo. Nuevo Saldo Activo estimado:{' '}
          <strong style={{ color: '#F8FAFC' }}>${formatUsd(estimatedNewActiveBalance)} USD.</strong>
        </p>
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
        {loading ? 'Reinvirtiendo...' : 'Confirmar Reinversión'}
      </button>
    </form>
  );
}
