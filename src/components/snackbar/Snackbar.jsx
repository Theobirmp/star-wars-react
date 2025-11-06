import PropTypes from 'prop-types';
import { compose } from '@reduxjs/toolkit';
import { AnimatePresence } from 'framer-motion';
import { notification } from 'antd';
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { withSnackbarProps } from './withSnackbarProps';
import { withModelProps } from '../../library';
import {
  closeSnackbar,
  isSnackbarOpen,
  snackbarType,
  snackbarContent,
} from '../../models/snackbar';
import { useEffect } from 'react';

const getIcon = (type) => {
  switch (type) {
    case 'success':
      return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
    case 'error':
      return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />;
    case 'info':
      return <InfoCircleOutlined style={{ color: '#1890ff' }} />;
    case 'warning':
    default:
      return <ExclamationCircleOutlined style={{ color: '#faad14' }} />;
  }
};

const Snackbar = ({
  handleClose,
  isSnackbarOpen,
  snackbarType,
  snackbarContent,
}) => {
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (isSnackbarOpen && snackbarContent) {
      api[snackbarType || 'warning']({
        message: 'Star Wars Explorer',
        description: snackbarContent,
        icon: getIcon(snackbarType),
        placement: 'topRight',
        duration: 6,
        style: {
          background: 'rgba(26, 26, 26, 0.95)',
          border: '1px solid rgba(255, 215, 0, 0.3)',
          borderRadius: '8px',
          backdropFilter: 'blur(10px)',
        },
        onClose: handleClose,
      });
    }
  }, [isSnackbarOpen, snackbarContent, snackbarType, api, handleClose]);

  return <AnimatePresence>{contextHolder}</AnimatePresence>;
};
Snackbar.propTypes = {
  handleClose: PropTypes.func.isRequired,
  isSnackbarOpen: PropTypes.bool.isRequired,
  snackbarType: PropTypes.string,
  snackbarContent: PropTypes.string,
};

const ComposedSnackbar = compose(
  withModelProps({
    closeSnackbar,
    isSnackbarOpen,
    snackbarType,
    snackbarContent,
  }),
  withSnackbarProps
)(Snackbar);

export default ComposedSnackbar;
