import React, { useState, useEffect } from 'react';
import { trackerAPI } from '../utils/api';
import toast from 'react-hot-toast';

const TrackerPage = () => {
  const [handles, setHandles] = useState({
    leetcode: '',
    codeforces: '',
    codechef: '',
    hackerrank: '',
  });
  const [stats, setStats] = useState({
    leetcode: null,
    codeforces: null,
    codechef: null,
    hackerrank: null,
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  // Problem management state
  const [problems, setProblems] = useState([]);
  const [problemStats, setProblemStats] = useState(null);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    platform: 'leetcode',
    difficulty: 'easy',
    status: 'pending',
    topic: '',
    notes: '',
  });

  useEffect(() => {
    fetchHandles();
    fetchProblems();
    fetchProblemStats();
    fetchAISuggestion();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchHandles = async () => {
    try {
      const response = await trackerAPI.getHandles();
      setHandles(response.data);
      if (Object.values(response.data).some(Boolean)) {
        await handleFetchStats();
      }
    } catch (error) {
      toast.error('Failed to load handles');
    }
  };

  const fetchProblems = async () => {
    try {
      const response = await trackerAPI.getProblems();
      setProblems(response.data);
    } catch (error) {
      toast.error('Failed to load problems');
    }
  };

  const fetchProblemStats = async () => {
    try {
      const response = await trackerAPI.getProblemStats();
      setProblemStats(response.data);
    } catch (error) {
      toast.error('Failed to load problem stats');
    }
  };

  const fetchAISuggestion = async () => {
    try {
      const response = await trackerAPI.getAISuggestion();
      setAiSuggestion(response.data);
    } catch (error) {
      console.error('Failed to load AI suggestion');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHandles(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      await trackerAPI.addHandles(handles);
      toast.success('Handles saved successfully!');
      await handleFetchStats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save handles');
    } finally {
      setLoading(false);
    }
  };

  const handleFetchStats = async () => {
    try {
      setFetching(true);
      const response = await trackerAPI.getStats();
      const newStats = response.data;

      // Update stats incrementally for each platform
      setStats(prevStats => ({
        ...prevStats,
        leetcode: newStats.leetcode,
        codeforces: newStats.codeforces,
        codechef: newStats.codechef,
        hackerrank: newStats.hackerrank,
      }));

      console.log('Updated stats:', {
        leetcode: newStats.leetcode,
        codeforces: newStats.codeforces,
        codechef: newStats.codechef,
        hackerrank: newStats.hackerrank,
      });

      toast.success('Stats fetched successfully!');
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      toast.error('Failed to fetch stats');
    } finally {
      setFetching(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProblem = async (e) => {
    e.preventDefault();
    try {
      if (editingProblem) {
        await trackerAPI.updateProblem(editingProblem._id, formData);
        toast.success('Problem updated successfully!');
      } else {
        await trackerAPI.addProblem(formData);
        toast.success('Problem added successfully!');
      }
      setShowAddForm(false);
      setEditingProblem(null);
      setFormData({
        name: '',
        platform: 'leetcode',
        difficulty: 'easy',
        status: 'pending',
        topic: '',
        notes: '',
      });
      await fetchProblems();
      await fetchProblemStats();
      await fetchAISuggestion();
    } catch (error) {
      toast.error('Failed to save problem');
    }
  };

  const handleEditProblem = (problem) => {
    setEditingProblem(problem);
    setFormData({
      name: problem.name,
      platform: problem.platform,
      difficulty: problem.difficulty,
      status: problem.status,
      topic: problem.topic,
      notes: problem.notes,
    });
    setShowAddForm(true);
  };

  const handleDeleteProblem = async (id) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      try {
        await trackerAPI.deleteProblem(id);
        toast.success('Problem deleted successfully!');
        await fetchProblems();
        await fetchProblemStats();
        await fetchAISuggestion();
      } catch (error) {
        toast.error('Failed to delete problem');
      }
    }
  };

  const platforms = [
    { id: 'leetcode', name: 'LeetCode', icon: '💻', color: 'from-orange-400 to-orange-600' },
    { id: 'codeforces', name: 'Codeforces', icon: '⚡', color: 'from-blue-400 to-blue-600' },
    { id: 'codechef', name: 'CodeChef', icon: '🍳', color: 'from-amber-400 to-amber-600' },
    { id: 'hackerrank', name: 'HackerRank', icon: '🎯', color: 'from-green-400 to-green-600' },
  ];

  const problemPlatforms = [
    { value: 'leetcode', label: 'LeetCode' },
    { value: 'gfg', label: 'GeeksforGeeks' },
    { value: 'codeforces', label: 'Codeforces' },
    { value: 'codechef', label: 'CodeChef' },
    { value: 'hackerrank', label: 'HackerRank' },
    { value: 'other', label: 'Other' },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'solved': return 'text-green-600 bg-green-100';
      case 'attempted': return 'text-yellow-600 bg-yellow-100';
      case 'pending': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Coding Tracker
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your coding progress and manage your problem-solving journey
          </p>
        </div>

        {/* AI Suggestion */}
        {aiSuggestion && (
          <div className="card mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🤖</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Suggestion</h3>
                <p className="text-gray-700 dark:text-gray-300">{aiSuggestion.suggestion}</p>
              </div>
            </div>
          </div>
        )}

        {/* Problem Statistics */}
        {problemStats && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Your Progress
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{problemStats.total}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Problems</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{problemStats.solved}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Solved</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{problemStats.streak}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak 🔥</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {problemStats.total > 0 ? Math.round((problemStats.solved / problemStats.total) * 100) : 0}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
              </div>
            </div>

            {/* Difficulty Breakdown */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">By Difficulty</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{problemStats.byDifficulty.easy}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Easy</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">{problemStats.byDifficulty.medium}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Medium</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{problemStats.byDifficulty.hard}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Hard</div>
                </div>
              </div>
            </div>

            {/* Progress Chart Placeholder */}
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Progress Chart</h3>
              <div className="text-center text-gray-500 dark:text-gray-400">
                Progress visualization coming soon...
              </div>
            </div>
          </div>
        )}

        {/* Add Problem Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary"
          >
            {showAddForm ? 'Cancel' : '+ Add Problem'}
          </button>
        </div>

        {/* Add/Edit Problem Form */}
        {showAddForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {editingProblem ? 'Edit Problem' : 'Add New Problem'}
            </h2>
            <form onSubmit={handleAddProblem} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Problem Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="input-field"
                    placeholder="e.g., Two Sum"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Platform *
                  </label>
                  <select
                    name="platform"
                    value={formData.platform}
                    onChange={handleFormChange}
                    className="input-field"
                    required
                  >
                    {problemPlatforms.map(platform => (
                      <option key={platform.value} value={platform.value}>
                        {platform.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Difficulty *
                  </label>
                  <select
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleFormChange}
                    className="input-field"
                    required
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Status *
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                    className="input-field"
                    required
                  >
                    <option value="pending">Pending</option>
                    <option value="attempted">Attempted</option>
                    <option value="solved">Solved</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Topic (optional)
                </label>
                <input
                  type="text"
                  name="topic"
                  value={formData.topic}
                  onChange={handleFormChange}
                  className="input-field"
                  placeholder="e.g., Array, Dynamic Programming"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes (optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleFormChange}
                  className="input-field"
                  rows="3"
                  placeholder="Any additional notes or solution approach..."
                />
              </div>
              <div className="flex gap-4">
                <button type="submit" className="btn-primary">
                  {editingProblem ? 'Update Problem' : 'Add Problem'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingProblem(null);
                    setFormData({
                      name: '',
                      platform: 'leetcode',
                      difficulty: 'easy',
                      status: 'pending',
                      topic: '',
                      notes: '',
                    });
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Problems List */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Your Problems ({problems.length})
          </h2>
          {problems.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No problems added yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start tracking your coding journey by adding your first problem!
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn-primary"
              >
                Add Your First Problem
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {problems.map(problem => (
                <div key={problem._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {problem.name}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                          {problem.difficulty}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(problem.status)}`}>
                          {problem.status}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Platform: {problem.platform}</span>
                        {problem.topic && <span>Topic: {problem.topic}</span>}
                        <span>Added: {new Date(problem.createdAt).toLocaleDateString()}</span>
                      </div>
                      {problem.notes && (
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                          {problem.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditProblem(problem)}
                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProblem(problem._id)}
                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Platform Handles Section */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Platform Handles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map(platform => (
              <div key={platform.id}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <span className="text-xl mr-2">{platform.icon}</span>
                  {platform.name} Username
                </label>
                <input
                  type="text"
                  name={platform.id}
                  value={handles[platform.id]}
                  onChange={handleChange}
                  className="input-field"
                  placeholder={`Enter your ${platform.name} username`}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleSave}
              disabled={loading}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Handles'}
            </button>
            <button
              onClick={handleFetchStats}
              disabled={fetching}
              className="btn-secondary disabled:opacity-50"
            >
              {fetching ? 'Fetching...' : 'Fetch Stats'}
            </button>
          </div>
        </div>

        {/* Platform Stats Section */}
        {(() => {
          console.log('Current stats state:', stats);
          return Object.values(stats).some(platformData => platformData !== null) || fetching;
        })() ? (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Platform Statistics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {platforms.map(platform => {
                const platformData = stats[platform.id];
                return (
                  <div key={platform.id} className={`card bg-gradient-to-br ${platform.color}`}>
                    <div className="text-white">
                      <p className="text-4xl mb-2">{platform.icon}</p>
                      <h3 className="text-xl font-bold mb-4">{platform.name}</h3>
                      {platformData ? (
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="opacity-80">Solved:</span>{' '}
                            <span className="font-bold text-lg">{platformData.solved}</span>
                          </p>
                          <p>
                            <span className="opacity-80">Rating:</span>{' '}
                            <span className="font-bold text-lg">{platformData.rating}</span>
                          </p>
                          {platformData.streak && (
                            <p>
                              <span className="opacity-80">Streak:</span>{' '}
                              <span className="font-bold text-lg">{platformData.streak}🔥</span>
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2 text-sm">
                          <p className="opacity-80">
                            {platform.id === 'codeforces' ? 'API Working ✅' :
                             platform.id === 'leetcode' ? 'Proxy API Unavailable ❌' :
                             platform.id === 'codechef' ? 'No Public API ❌' :
                             'Limited API Access ❌'}
                          </p>
                          <p className="text-xs opacity-60 mt-2">
                            {platform.id === 'codeforces' ? 'Enter username to fetch stats' :
                             platform.id === 'leetcode' ? 'Consider manual problem tracking' :
                             platform.id === 'codechef' ? 'Use manual problem tracking' :
                             'Use manual problem tracking'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default TrackerPage;