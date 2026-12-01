export const DEFAULT_WALLETS = {
  BEP20: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  TON: 'UQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJKZ'
};

export const formatShortAddress = (addr = '') => {
  if (!addr || addr.length <= 12) return addr;
  return `${addr.slice(0, 5)}...${addr.slice(-4)}`;
};

export const formatUsd = (val) =>
  Number(val || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
