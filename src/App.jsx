import { useState } from 'react';
import './App.css';
import Header from './Header';
import StatsCard from './StatusCard';
import UserForm from './UserForm';
import Preview from './Preview';

export default function App() {
  const [data, setData] = useState({ name: '', email: '', password: '' });
  return (
    <div className="dashboard">
      <Header />
      <StatsCard />
      <div className="card">
        <UserForm onUpdate={setData} />
      </div>
      <div className="card">
        <Preview userData={data} />
      </div>
    </div>
  );
}