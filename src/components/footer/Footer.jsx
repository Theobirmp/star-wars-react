import { motion } from 'framer-motion';
import { Typography } from 'antd';
import { GithubOutlined } from '@ant-design/icons';

const { Text } = Typography;

const Footer = () => (
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 1, duration: 0.8 }}
    style={{
      gridArea: 'footer',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px 16px',
      background:
        'linear-gradient(135deg, rgba(26, 26, 26, 0.95), rgba(40, 40, 40, 0.85))',
      border: '1px solid rgba(255, 215, 0, 0.3)',
      borderRadius: '12px',
      backdropFilter: 'blur(15px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    }}
  >
    <motion.div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        width: '100%',
        maxWidth: '600px',
      }}
    >
      {/* Main content */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: '500',
            textAlign: 'center',
          }}
        >
          Star Wars Explorer
        </Text>
        <Text
          style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '14px',
          }}
        >
          •
        </Text>
        <Text
          style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '14px',
          }}
        >
          Built with React & Star Wars API
        </Text>
      </motion.div>

      {/* Links and year */}
      <motion.div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
        >
          <GithubOutlined
            style={{
              color: '#FFD700',
              fontSize: '18px',
              cursor: 'pointer',
            }}
          />
        </motion.div>

        <Text
          style={{
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '12px',
            letterSpacing: '0.5px',
          }}
        >
          © {new Date().getFullYear()} • Designed & Developed with passion
        </Text>
      </motion.div>
    </motion.div>
  </motion.div>
);

export default Footer;
