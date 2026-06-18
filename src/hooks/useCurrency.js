import { useContext } from 'react';
import { CurrencyContext } from '../context/CurrencyContext';

export default function useCurrency() {
  const { currency } = useContext(CurrencyContext);
  
  const convertPrice = (price) => {
    if (currency === 'PLN') return (price * 4).toFixed(2);
    return price.toFixed(2);
  };

  const getSymbol = () => currency === 'PLN' ? 'zł' : '$';

  return { convertPrice, getSymbol, currency };
}