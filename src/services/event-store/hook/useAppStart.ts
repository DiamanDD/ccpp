import { useAppDispatch } from '../store';
import { short, start } from '../model';
import { getDomain, useJWT, useQueryParams } from '@/shared';

const url = window.location.href;

export const useAppStart = () => {
  const jwt = useJWT();
  const params = useQueryParams();
  const dispatch = useAppDispatch();
  const startVacuum = () => {
    if (params.utmPartnerId && params.utmProductId && jwt) {
      dispatch(
        start({
          payload: {
            clientType: getDomain(jwt),
            url,
            partnerId: params.utmPartnerId,
            productId: params.utmProductId,
            utmMarks: { ...params },
          },
        }),
      );
    }
    if (params.deeplink && jwt) {
      dispatch(
        short({
          payload: {
            clientType: getDomain(jwt),
            url,
            utmMarks: { ...params },
          },
        }),
      );
    }
  };

  return {
    startVacuum,
    url,
    partnerId: params.utmPartnerId,
    productId: params.utmProductId,
    deeplink: params.deeplink,
  };
};
