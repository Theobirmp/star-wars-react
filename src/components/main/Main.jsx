import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, Descriptions, Typography, Avatar, Empty } from 'antd';
import {
  UserOutlined,
  GlobalOutlined,
  CalendarOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import { withModelProps } from '../../library/withModelProps';
import { selectedResultSelector } from '../../models/search-results';
import {
  showFavoritesSelector,
  selectedFavoriteSelector,
} from '../../models/favorites';

const { Title, Text } = Typography;

const getIconForKey = (key) => {
  const keyLower = key.toLowerCase();
  if (keyLower.includes('name')) return <UserOutlined />;
  if (keyLower.includes('birth') || keyLower.includes('created'))
    return <CalendarOutlined />;
  if (keyLower.includes('world') || keyLower.includes('planet'))
    return <GlobalOutlined />;
  if (
    keyLower.includes('height') ||
    keyLower.includes('mass') ||
    keyLower.includes('gender') ||
    keyLower.includes('hair') ||
    keyLower.includes('skin') ||
    keyLower.includes('eye')
  )
    return <UserOutlined />;
  if (
    keyLower.includes('climate') ||
    keyLower.includes('terrain') ||
    keyLower.includes('population') ||
    keyLower.includes('diameter')
  )
    return <GlobalOutlined />;
  return <RocketOutlined />;
};

const formatValue = (value, key) => {
  if (Array.isArray(value)) {
    return value.length > 3 ? `${value.length} items` : value.join(', ');
  }
  if (typeof value === 'string' && value.includes('http')) {
    return (
      <a
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#FFD700', textDecoration: 'underline' }}
      >
        View Resource
      </a>
    );
  }

  // Format specific fields for better readability
  if (key === 'birth_year') {
    return value === 'unknown' ? '🤷‍♂️ Unknown' : `📅 ${value}`;
  }
  if (key === 'height') {
    return value === 'unknown' ? '🤷‍♂️ Unknown' : `📏 ${value} cm`;
  }
  if (key === 'mass') {
    return value === 'unknown' ? '🤷‍♂️ Unknown' : `⚖️ ${value} kg`;
  }
  if (key === 'population') {
    return value === 'unknown'
      ? '🤷‍♂️ Unknown'
      : `👥 ${Number(value).toLocaleString()}`;
  }
  if (key === 'diameter') {
    return value === 'unknown'
      ? '🤷‍♂️ Unknown'
      : `🌍 ${Number(value).toLocaleString()} km`;
  }
  if (key === 'climate') {
    return `🌤️ ${value}`;
  }
  if (key === 'terrain') {
    return `🏔️ ${value}`;
  }

  return String(value);
};

// Fields to exclude from display to avoid clutter
const EXCLUDED_FIELDS = [
  'created',
  'edited',
  'url',
  'homeworld', // Too long URL
  'films', // Too many URLs
  'species', // Too many URLs
  'vehicles', // Too many URLs
  'starships', // Too many URLs
  'residents', // Too many URLs for planets
  'pilots', // Too many URLs for vehicles
  'people', // For planets - too many URLs
  'characters', // For vehicles - too many URLs
];

// Filter and format the data for better display
const filterDisplayData = (selector) => {
  if (!selector) return null;

  const filtered = Object.entries(selector).filter(
    ([key]) => !EXCLUDED_FIELDS.includes(key)
  );

  return Object.fromEntries(filtered);
};

const renderContent = (selector) => {
  const filteredData = filterDisplayData(selector);

  if (filteredData) {
    const entries = Object.entries(filteredData);
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card
          style={{
            background: 'rgba(26, 26, 26, 0.9)',
            border: '1px solid rgba(139, 38, 53, 0.3)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            height: '100%',
          }}
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Avatar
                size="large"
                style={{
                  background: 'linear-gradient(45deg, #8B2635, #A73D47)',
                  color: '#ffffff',
                  fontWeight: 'bold',
                }}
                icon={<RocketOutlined />}
              />
              <Title
                level={3}
                style={{
                  color: '#8B2635',
                  margin: 0,
                  fontFamily: 'Orbitron, monospace',
                }}
              >
                {selector.name || 'Star Wars Entity'}
              </Title>
            </div>
          }
        >
          <Descriptions
            bordered
            column={{ xs: 1, sm: 1, md: 2 }}
            size="middle"
            style={{
              '& .ant-descriptions-item-label': {
                background: 'rgba(139, 38, 53, 0.1)',
                color: '#8B2635',
                fontWeight: 'bold',
                borderColor: 'rgba(139, 38, 53, 0.3)',
              },
              '& .ant-descriptions-item-content': {
                background: 'rgba(26, 26, 26, 0.5)',
                color: '#ffffff',
                borderColor: 'rgba(139, 38, 53, 0.3)',
              },
            }}
          >
            {entries.map(([key, value], index) => (
              <Descriptions.Item
                key={key}
                label={
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    {getIconForKey(key)}
                    <Text
                      style={{ color: '#8B2635', textTransform: 'capitalize' }}
                    >
                      {key.replace(/_/g, ' ')}
                    </Text>
                  </motion.div>
                }
              >
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  <Text style={{ color: '#ffffff' }}>
                    {formatValue(value, key)}
                  </Text>
                </motion.div>
              </Descriptions.Item>
            ))}
          </Descriptions>
        </Card>
      </motion.div>
    );
  } else {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Card
          style={{
            background: 'rgba(26, 26, 26, 0.9)',
            border: '1px solid rgba(255, 215, 0, 0.3)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            width: '100%',
            textAlign: 'center',
          }}
        >
          <Empty
            image={
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={{ fontSize: '64px', color: '#8B2635' }}
              >
                ⭐
              </motion.div>
            }
            description={
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Title
                  level={2}
                  style={{
                    color: '#8B2635',
                    fontFamily: 'Orbitron, monospace',
                    textShadow: '0 0 10px rgba(139, 38, 53, 0.5)',
                  }}
                  className="glow-text"
                >
                  May the Force be with you!
                </Title>
                <Text style={{ color: '#ffffff', fontSize: '16px' }}>
                  Search the galaxy to discover amazing Star Wars content
                </Text>
              </motion.div>
            }
          />
        </Card>
      </motion.div>
    );
  }
};

const Main = ({
  showFavoritesSelector,
  selectedFavoriteSelector,
  selectedResultSelector,
}) => (
  <motion.div
    initial={{ x: 300, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
    style={{ gridArea: 'main', padding: '16px' }}
  >
    <AnimatePresence mode="wait">
      {showFavoritesSelector
        ? renderContent(selectedFavoriteSelector)
        : renderContent(selectedResultSelector)}
    </AnimatePresence>
  </motion.div>
);
Main.propTypes = {
  showFavoritesSelector: PropTypes.bool.isRequired,
  selectedFavoriteSelector: PropTypes.object,
  selectedResultSelector: PropTypes.object,
};

const ComposedMain = withModelProps({
  showFavoritesSelector,
  selectedFavoriteSelector,
  selectedResultSelector,
})(Main);

export default ComposedMain;
