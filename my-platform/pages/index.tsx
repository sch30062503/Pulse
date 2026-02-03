import React from 'react';
import Link from 'next/link';

const Home = () => {
  return (
    <div>
      <h1>Welcome to Human-First Social Platform</h1>
      <Link href="/dashboard">Go to Dashboard</Link>
    </div>
  );
};

export default Home;
