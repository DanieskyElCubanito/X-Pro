import React, { useState, useEffect } from 'react';
import WebApp from '@twa-dev/sdk';
import DepositSection from '../components/portfolio/DepositSection';
import ReinvestSection from '../components/portfolio/ReinvestSection';
import WithdrawSection from '../components/portfolio/WithdrawSection';
 
export default function PortfolioView({ userData, initialSection = 'deposit', onUpdate }) {
  const [activeSection, setActiveSection] = useState(initialSection || 'deposit');
  const [selectedNetwork, setSelectedNetwork] = useState('BEP20');
  const [withdrawNetwork, setWithdrawNetwork] = useState('BEP20');
  const [amount, setAmount] = useState('');

  const availableBalance = Number(userData?.balance ?? 0);
  const currentActiveBalance = Number(userData?.active_investments ?? 0);

  useEffect(() => {
    if (
      initialSection === 'deposit' ||
      initialSection === 'withdraw' ||
      initialSection === 'reinvest'
    ) {
      setActiveSection(initialSection);
      if (initialSection === 'reinvest' && availableBalance > 0) {
        setAmount(availableBalance.toFixed(2));
      } else {
        setAmount('');
      }
    }
  }, [initialSection, availableBalance]);

  const safeHaptic = (style = 'light') => {
    try {
      if (WebApp.HapticFeedback) WebApp.HapticFeedback.impactOccurred(style);
    } catch (e) {}
  };

  const pageTitle =
    activeSection === 'reinvest'
      ? 'Reinvertir'
      : activeSection === 'withdraw'
      ? 'Retirar'
      : 'Depositar';

  const tabs = [
    { key: 'deposit', label: 'Depositar' },
    { key: 'withdraw', label: 'Retirar' },
    { key: 'reinvest', label: 'Reinvertir' }
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingBottom: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '800', color: '#F8FAFC', flexShrink: 0 }}>
          {pageTitle}
        </h2>

        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                safeHaptic('light');
                setActiveSection(t.key);
              }}
              style={{
                backgroundColor: activeSection === t.key ? '#111C2E' : 'transparent',
                color: activeSection === t.key ? '#22D3EE' : '#94A3B8',
                border: activeSection === t.key ? '1px solid #22D3EE' : '1px solid #1E293B',
                borderRadius: '999px',
                padding: '5px 9px',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {activeSection === 'reinvest' && (
        <ReinvestSection
          userData={userData}
          availableBalance={availableBalance}
          currentActiveBalance={currentActiveBalance}
          amount={amount}
          setAmount={setAmount}
          onUpdate={onUpdate}
        />
      )}

      {activeSection === 'deposit' && (
        <DepositSection
          userData={userData}
          selectedNetwork={selectedNetwork}
          setSelectedNetwork={setSelectedNetwork}
        />
      )}

      {activeSection === 'withdraw' && (
        <WithdrawSection
          userData={userData}
          availableBalance={availableBalance}
          withdrawNetwork={withdrawNetwork}
          setWithdrawNetwork={setWithdrawNetwork}
          amount={amount}
          setAmount={setAmount}
          onUpdate={onUpdate}
        />
      )}
    </div>
  );
}
