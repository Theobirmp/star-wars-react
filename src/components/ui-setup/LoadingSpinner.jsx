import { motion } from 'framer-motion';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import PropTypes from 'prop-types';

const LoadingSpinner = ({
  size = 'large',
  tip = 'Searching the galaxy...',
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
    }}
  >
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
    >
      <Spin
        size={size}
        tip={tip}
        indicator={
          <LoadingOutlined
            style={{
              fontSize: size === 'large' ? 48 : 24,
              color: '#FFD700',
            }}
          />
        }
      />
    </motion.div>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      style={{
        marginTop: '16px',
        color: '#FFD700',
        fontSize: '16px',
        fontWeight: 500,
        textAlign: 'center',
      }}
    >
      {tip}
    </motion.div>
  </motion.div>
);

LoadingSpinner.propTypes = {
  size: PropTypes.string,
  tip: PropTypes.string,
};

export default LoadingSpinner;
