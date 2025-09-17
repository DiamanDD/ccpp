import React from 'react';

import { Ic24ArrowLeftBigOutlined } from '../../../assets';
import { useMainLocation } from '../../../hooks';
import { Link } from '../../../ui-kit';

interface Props {
  title?: string;
}

export const BackLink = ({ title }: Props) => {
  const href = useMainLocation();

  return (
    <Link
      css={{
        display: 'none',
        '@sm': {
          display: 'flex',
        },
      }}
      href={href}
    >
      <Ic24ArrowLeftBigOutlined />
      {title || ''}
    </Link>
  );
};
