import { compose } from '@reduxjs/toolkit';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import {
  Typography,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { Input, Button, Space, Card } from 'antd';
import { SearchOutlined, StarOutlined } from '@ant-design/icons';
import { withHeaderProps } from './withHeaderProps';
import { withModelProps } from '../../library';
import {
  fetchSearchResults,
  clearSearchResults,
  setFilters,
} from '../../models/search-results';
import {
  setShowFavorites,
  showFavoritesSelector,
} from '../../models/favorites';
import { OPTIONS_LIST } from './constants';
import styles from './styles';

const Header = ({
  showFavoritesSelector,
  setShowFavorites,
  option,
  handleChange,
  handleSearch,
  handleClick,
}) => (
  <motion.div
    initial={{ y: -100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
    style={{ gridArea: 'header', padding: '16px' }}
  >
    <Card
      style={{
        background: 'rgba(26, 26, 26, 0.9)',
        border: '1px solid rgba(139, 38, 53, 0.3)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
      }}
    >
      <div style={styles.header}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Typography
            variant="h1"
            align="center"
            sx={{
              ...styles.heading,
              fontFamily: 'Orbitron, monospace',
              background: 'linear-gradient(45deg, #8B2635, #A73D47)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 20px rgba(139, 38, 53, 0.5)',
            }}
            className="glow-text"
          >
            ⭐ STAR WARS EXPLORER ⭐
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={styles.filters}
        >
          <Space
            wrap
            size="middle"
            style={{ justifyContent: 'center', width: '100%' }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Select
                size="large"
                value={option}
                onChange={handleChange}
                sx={{
                  minWidth: 120,
                  '& .MuiOutlinedInput-root': {
                    background: 'rgba(26, 26, 26, 0.9)',
                    border: '1px solid rgba(139, 38, 53, 0.5)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    '&:hover': {
                      borderColor: '#8B2635',
                    },
                    '&.Mui-focused': {
                      borderColor: '#8B2635',
                    },
                  },
                  '& .MuiSelect-select': {
                    color: '#ffffff',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(139, 38, 53, 0.5)',
                  },
                  '& .MuiSvgIcon-root': {
                    color: '#8B2635',
                  },
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      bgcolor: 'rgba(26, 26, 26, 0.98)',
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(139, 38, 53, 0.5)',
                      '& .MuiMenuItem-root': {
                        color: '#ffffff',
                        '&:hover': {
                          backgroundColor: 'rgba(139, 38, 53, 0.2)',
                        },
                        '&.Mui-selected': {
                          backgroundColor: 'rgba(139, 38, 53, 0.3)',
                        },
                        '&.Mui-selected:hover': {
                          backgroundColor: 'rgba(139, 38, 53, 0.4)',
                        },
                      },
                    },
                  },
                }}
              >
                {OPTIONS_LIST.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Input
                size="large"
                placeholder="Search the galaxy..."
                prefix={<SearchOutlined style={{ color: '#8B2635' }} />}
                onChange={handleSearch}
                style={{
                  width: 250,
                  background: 'rgba(26, 26, 26, 0.8)',
                  border: '1px solid rgba(139, 38, 53, 0.3)',
                  borderRadius: '8px',
                }}
              />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                type="primary"
                size="large"
                icon={<SearchOutlined />}
                onClick={handleClick}
                style={{
                  background: 'linear-gradient(45deg, #8B2635, #A73D47)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 600,
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(139, 38, 53, 0.3)',
                }}
              >
                Search
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={showFavoritesSelector}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8B2635',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track':
                        {
                          background:
                            'linear-gradient(45deg, #8B2635, #A73D47)',
                        },
                    }}
                  />
                }
                label={
                  <span
                    style={{
                      color: '#8B2635',
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <StarOutlined /> Show Favorites
                  </span>
                }
                onChange={() => setShowFavorites()}
                style={{ color: '#8B2635' }}
              />
            </motion.div>
          </Space>
        </motion.div>
      </div>
    </Card>
  </motion.div>
);

Header.propTypes = {
  showFavoritesSelector: PropTypes.bool.isRequired,
  setShowFavorites: PropTypes.func.isRequired,
  option: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  handleSearch: PropTypes.func.isRequired,
  handleClick: PropTypes.func.isRequired,
};

const ComposedHeader = compose(
  withModelProps({
    fetchSearchResults,
    clearSearchResults,
    showFavoritesSelector,
    setShowFavorites,
    setFilters,
  }),
  withHeaderProps
)(Header);

export default ComposedHeader;
