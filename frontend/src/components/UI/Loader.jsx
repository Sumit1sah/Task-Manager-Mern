const Loader = ({ size = 40, overlay = false }) => {
  if (overlay) {
    return (
      <div className="loader-overlay">
        <div className="spinner" style={{ width: size, height: size }} />
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
      <div className="spinner" style={{ width: size, height: size }} />
    </div>
  );
};

export default Loader;
