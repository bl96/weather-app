import React, { FunctionComponent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFrown } from '@fortawesome/free-solid-svg-icons';

type ErrorMessageProps = {
  message: string;
};

export const ErrorMessage: FunctionComponent<ErrorMessageProps> = ({ message }) => (
  <span className="error-message request-error">
    <FontAwesomeIcon icon={faFrown} />
    <span style={{ fontSize: '20px' }}> {message}</span>
  </span>
);
