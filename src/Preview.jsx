export default function Preview({ userData }) {
  return (
    <div>
      <h3>Live Preview</h3>
      <p>Name: {userData.name || '...'}</p>
      <p>Email: {userData.email || '...'}</p>
      <p>Password: {userData.password || '...'}</p>
    </div>
  );
}
