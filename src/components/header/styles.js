export default {
  header: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '24px',
    gap: '24px',
  },
  heading: {
    fontFamily: 'Orbitron, monospace',
    fontSize: {
      xs: '1.8rem',
      sm: '2.5rem',
      md: '3.2rem',
    },
    fontWeight: 900,
    textAlign: 'center',
    marginBottom: '16px',
    display: 'block',
    textShadow: '0 0 20px rgba(255, 215, 0, 0.5)',
  },
  filters: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    width: '100%',
    maxWidth: '800px',
  },
};
