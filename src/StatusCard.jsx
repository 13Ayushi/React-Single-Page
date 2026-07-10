import { useState } from 'react';

export default function StatusCard() {
  const [count, setCount] = useState(0);
  const [on, setOn] = useState(false);

  return (
    <div className="card">
      <h3>System Controls</h3>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      
      {/* Toggle Logic */}
      <button onClick={() => setOn(!on)}>
        {on ? "Turn Off" : "Turn On"}
      </button>
      <p>Status: {on ? "Active" : "Inactive"}</p>
    </div>
  );
}