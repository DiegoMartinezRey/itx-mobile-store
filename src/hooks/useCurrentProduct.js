import { useContext } from 'react';
import { CurrentProductContext } from '../context/CurrentProductContext';

export function useCurrentProduct() {
  return useContext(CurrentProductContext);
}
