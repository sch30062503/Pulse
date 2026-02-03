import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import CoffeeSupport from './CoffeeSupport';
import ReputationBadge from './ReputationBadge';

const Dashboard = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    fetchUser();
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h1>Welcome, {user.email}</h1>
      <div className="reputation">
        <h2>Reputation</h2>
        <ReputationBadge type="global" points={100} />
      </div>
      <CoffeeSupport />
    </div>
  );
};

export default Dashboard;
