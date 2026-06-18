export default function Breadcrumbs({ path }) {
  return (
    <div
      style={{
        marginBottom: '20px',
        color: '#666'
      }}
    >
      {path}
    </div>
  );
}