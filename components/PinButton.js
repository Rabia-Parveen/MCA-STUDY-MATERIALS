function PinButton({ pinned, onClick }) {
  return (
    <button
      style={{
        position: 'absolute',
        top: 8,
        left: 8,
        background: pinned ? '#ffeeba' : '#e0e0e0',
        border: 'none',
        borderRadius: '50%',
        width: 32,
        height: 32,
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}
      title={pinned ? 'Unpin' : 'Pin'}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {pinned ? '📌' : '📍'}
    </button>
  );
}