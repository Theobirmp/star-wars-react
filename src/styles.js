export default {
  root: {
    height: '100vh',
    padding: '8px',
    display: 'grid',
    gridTemplateRows: 'auto 1fr auto',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
    gridTemplateAreas: {
      xs: `
        "header header header header"
        "sidebar sidebar sidebar sidebar"
        "main main main main" 
        "footer footer footer footer"
        `,
      sm: `
        "header header header header"
        "sidebar sidebar main main"
        "sidebar sidebar main main" 
        "footer footer footer footer"
        `,
      md: `
        "header header header header"
        "sidebar main main main"
        "sidebar main main main" 
        "footer footer footer footer"
        `,
    },
    background: 'transparent',
  },
  footer: {
    gridArea: 'footer',
    minHeight: '20px',
  },
};
