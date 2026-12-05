import React, { FunctionComponent } from 'react';
import { InfinitySpin } from 'react-loader-spinner';

export const Loader: FunctionComponent = () => (
  <div className="loader">
    <InfinitySpin width='100px' />
  </div>
);
