import { ConfigProvider, theme } from 'antd';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { Header, Main, Sidebar, Snackbar, Footer } from './components';
import styles from './styles';
import './App.css';

export function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#8B2635', // Deep purple/red
          colorPrimaryHover: '#A73D47',
          colorPrimaryActive: '#6B1E29',
          colorBgContainer: '#0a0a0a',
          colorBgElevated: '#1a1a1a',
          colorText: '#ffffff',
          colorTextSecondary: '#cccccc',
          borderRadius: 8,
          // Dropdown specific colors
          colorBgBase: '#1a1a1a',
          colorBorder: '#8B2635',
          colorBorderSecondary: 'rgba(139, 38, 53, 0.3)',
        },
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Box component="section" sx={styles.root}>
          <Header />
          <Main />
          <Sidebar />
          <Footer />
          <Snackbar />
        </Box>
      </motion.div>
    </ConfigProvider>
  );
}
