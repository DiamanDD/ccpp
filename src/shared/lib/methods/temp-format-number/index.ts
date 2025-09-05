import { formatNumber as omegaFormat } from '@omega/ui-retail';

function formatNumber(currentNumber: number, symbol = '\u20BD', symbolAtEnd = true) {
  const isNegative = currentNumber < 0;
  const absNum = Math.abs(currentNumber);
  let formatted = absNum.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (symbolAtEnd) {
    formatted += ` ${symbol}`;
  } else {
    formatted = `${symbol} ${formatted}`;
  }

  return isNegative ? `-${formatted}` : formatted;
}

const exportFunction = omegaFormat && typeof omegaFormat === 'function' ? omegaFormat : formatNumber;
export { exportFunction as formatNumber };
