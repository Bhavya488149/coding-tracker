import React, { useState, useEffect } from 'react';
import { trackerAPI, userAPI } from '../utils/api';
import toast from 'react-hot-toast';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import LoadingSkeleton from '../components/LoadingSkeleton';
import StatCard from '../components/StatCard';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [trackerStats, setTrackerStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [userRes, trackerRes] = await Promise.all([
        userAPI.getStats(),
        trackerAPI.getStats(),
      ]);
      setStats(userRes.data);
      setTrackerStats(trackerRes.data);
    } catch (error) {
      toast.error('Failed to load stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <LoadingSkeleton count={4} />
      </div>
    );
  }

  const chartData = [
    { name: 'Week 1', problems: 12, rating: 1400 },
    { name: 'Week 2', problems: 18, rating: 1450 },
    { name: 'Week 3', problems: 15, rating: 1500 },
    { name: 'Week 4', problems: 22, rating: 1600 },
    { name: 'Week 5', problems: 25, rating: 1700 },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome back! Here's your coding progress overview.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon="📊"
            label="Total Problems"
            value={stats?.totalProblems || 0}
            change={5}
          />
          <StatCard
            icon="🎯"
            label="Platforms Connected"
            value={stats?.platformsConnected || 0}
          />
          <StatCard
            icon="🔥"
            label="Current Streak"
            value={`${stats?.streak || 0}d`}
            change={15}
          />
          <StatCard
            icon="⭐"
            label="Average Rating"
            value={stats?.avgRating || 0}
            change={8}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Problems Chart */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Problems Solved (Weekly)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="problems" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Rating Chart */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Rating Progress
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rating"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Stats */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Platform Statistics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {trackerStats?.platforms?.map((platform) => (
              <div key={platform.name} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{platform.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {platform.solved}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Rating: {platform.rating}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
