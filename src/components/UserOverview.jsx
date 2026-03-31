import React, { useEffect, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOverview } from "../store/userSlice";

const StatCard = memo(function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
});

const UserOverview = memo(function UserOverview() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchUserOverview());
  }, [dispatch]);

  if (loading) return <div className="loading-state">Loading user data...</div>;
  if (error) return <div className="error-state">Error: {error}</div>;
  if (!data) return null;

  return (
    <div className="user-overview">
      <h2>User Overview</h2>
      <div className="stats">
        <StatCard title="Total Users" value={data.totalUsers.toLocaleString()} />
        <StatCard title="Active Today" value={data.activeToday.toLocaleString()} />
        <StatCard title="New This Week" value={data.newThisWeek.toLocaleString()} />
        <StatCard title="Revenue" value={`$${data.revenue.toLocaleString()}`} />
      </div>
    </div>
  );
});

export default UserOverview;