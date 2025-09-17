import { useEffect } from 'react';

import { dtrumInstantAction } from '@/shared';

import { MF_DISPLAY_DTRUM_ACTION } from '../constants/common';

const INIT_ACTION = 'Начало работы микрофронта';
const LEAVE_ACTION = 'Конец работы микрофронта';

interface Props {
  productPath: string;
  referrer?: string;
  delimeter?: string;
  stream?: string;
  needSend?: boolean;
}
export const useMfMountMetric = ({ stream, productPath, delimeter, needSend = false }: Props) => {
  if (!stream || !productPath) {
    console.error('Необходимо объявить ненулевые значения переменных stream и productPath');
  }

  useEffect(() => {
    if (!needSend) return;

    const getAction = (action: string) => [stream, productPath, MF_DISPLAY_DTRUM_ACTION, action].join(delimeter);
    dtrumInstantAction({ actionName: getAction(INIT_ACTION) });

    return () => {
      dtrumInstantAction({ actionName: getAction(LEAVE_ACTION) });
    };
  }, [needSend]); // Добавлены недостающие зависимости
};
