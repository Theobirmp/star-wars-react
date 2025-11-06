import { compose } from '@reduxjs/toolkit';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@mui/material';
import { Card, Avatar, Button, Typography, Badge } from 'antd';
import { HeartOutlined, HeartFilled, RocketOutlined } from '@ant-design/icons';
import { Virtuoso } from 'react-virtuoso';
import { withModelProps } from '../../library/withModelProps';
import { withSidebarProps } from './withSidebarProps';
import {
  fetchSearchResults,
  nextPageSelector,
  setSelectedResult,
  nameListSelector,
  searchResultsCountSelector,
  searchingSelector,
  searchResultsSelector,
  filtersSelector,
  selectedResultIndexSelector,
} from '../../models/search-results';
import {
  showFavoritesSelector,
  setSelectedFavorite,
  isFavoriteSelector,
  favoriteNameListSelector,
  favoritesCountSelector,
  favoritesSelector,
  addFavorite,
  removeFavorite,
  selectedFavoriteIndexSelector,
} from '../../models/favorites';

const { Text } = Typography;

const Sidebar = ({
  isFavoriteSelector,
  handleLinkClick,
  loadMore,
  handleFavoriteClick,
  getItemName,
  showSkeleton,
  totalCount,
  getNameList,
  isSelected,
  isMobile,
}) => (
  <motion.div
    initial={{ x: -300, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
    style={{ gridArea: 'sidebar', padding: '16px' }}
  >
    <Card
      title={
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RocketOutlined style={{ color: '#8B2635', fontSize: '18px' }} />
          <Text
            style={{ color: '#8B2635', fontWeight: 'bold', fontSize: '16px' }}
          >
            Galaxy Results
          </Text>
          <Badge
            count={totalCount}
            style={{ backgroundColor: '#8B2635', color: '#ffffff' }}
          />
        </motion.div>
      }
      style={{
        height: '100%',
        background: 'rgba(26, 26, 26, 0.9)',
        border: '1px solid rgba(139, 38, 53, 0.3)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
      }}
      bodyStyle={{
        padding: '12px',
        height: 'calc(100% - 70px)',
        overflow: 'hidden',
      }}
    >
      <AnimatePresence>
        {showSkeleton ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {Array(isMobile ? 5 : 10)
              .fill(null)
              .map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  style={{ marginBottom: '12px' }}
                >
                  <Card
                    size="small"
                    style={{ background: 'rgba(40, 40, 40, 0.5)' }}
                  >
                    <Skeleton active title={false} paragraph={{ rows: 1 }} />
                  </Card>
                </motion.div>
              ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ height: '100%' }}
          >
            <Virtuoso
              style={{ height: '100%' }}
              totalCount={totalCount}
              itemContent={(index) => (
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ marginBottom: '8px' }}
                >
                  <Card
                    size="small"
                    hoverable
                    onClick={() => handleLinkClick(index)}
                    style={{
                      background: isSelected(index)
                        ? 'rgba(139, 38, 53, 0.2)'
                        : 'rgba(40, 40, 40, 0.6)',
                      border: isSelected(index)
                        ? '2px solid #8B2635'
                        : '1px solid rgba(139, 38, 53, 0.2)',
                      borderRadius: '8px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                    }}
                    bodyStyle={{ padding: '12px' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          flex: 1,
                        }}
                      >
                        <Avatar
                          size="small"
                          style={{
                            background:
                              'linear-gradient(45deg, #8B2635, #A73D47)',
                            color: '#ffffff',
                            fontWeight: 'bold',
                          }}
                        >
                          {getNameList(index)?.charAt(0) || '?'}
                        </Avatar>
                        <Text
                          style={{
                            color: isSelected(index) ? '#8B2635' : '#ffffff',
                            fontWeight: isSelected(index) ? 'bold' : 'normal',
                            fontSize: '14px',
                          }}
                          ellipsis={{ tooltip: getNameList(index) }}
                        >
                          {getNameList(index)}
                        </Text>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Button
                          type="text"
                          icon={
                            isFavoriteSelector(getItemName(index)) ? (
                              <HeartFilled
                                style={{ color: '#ff4d4f', fontSize: '16px' }}
                              />
                            ) : (
                              <HeartOutlined
                                style={{ color: '#8B2635', fontSize: '16px' }}
                              />
                            )
                          }
                          onClick={(e) => handleFavoriteClick(e, index)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '4px',
                            height: 'auto',
                          }}
                        />
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              )}
              endReached={loadMore}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  </motion.div>
);

Sidebar.propTypes = {
  isFavoriteSelector: PropTypes.func.isRequired,
  handleLinkClick: PropTypes.func.isRequired,
  loadMore: PropTypes.func.isRequired,
  handleFavoriteClick: PropTypes.func.isRequired,
  getItemName: PropTypes.func.isRequired,
  showSkeleton: PropTypes.bool.isRequired,
  totalCount: PropTypes.number.isRequired,
  getNameList: PropTypes.func.isRequired,
  isSelected: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

const ComposedSidebar = compose(
  withModelProps({
    searchResultsSelector,
    fetchSearchResults,
    nameListSelector,
    searchResultsCountSelector,
    nextPageSelector,
    setSelectedResult,
    searchingSelector,
    addFavorite,
    isFavoriteSelector,
    removeFavorite,
    showFavoritesSelector,
    favoriteNameListSelector,
    favoritesCountSelector,
    favoritesSelector,
    setSelectedFavorite,
    filtersSelector,
    selectedFavoriteIndexSelector,
    selectedResultIndexSelector,
  }),
  withSidebarProps
)(Sidebar);

export default ComposedSidebar;
