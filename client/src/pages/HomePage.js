import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: '📊',
      title: 'Real-time Stats',
      description: 'Track your coding progress across multiple platforms in real-time',
    },
    {
      icon: '🎯',
      title: 'Goal Tracking',
      description: 'Set and achieve your coding goals with our intelligent tracking system',
    },
    {
      icon: '📈',
      title: 'Progress Charts',
      description: 'Visualize your progress with beautiful, interactive charts',
    },
    {
      icon: '🔗',
      title: 'Multi-Platform',
      description: 'Connect accounts from LeetCode, Codeforces, CodeChef, and HackerRank',
    },
    {
      icon: '🏆',
      title: 'Leaderboard',
      description: 'Compete with friends and see where you stand on the leaderboard',
    },
    {
      icon: '⚡',
      title: 'Smart Insights',
      description: 'Get AI-powered insights to improve your coding skills',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Connect Your Accounts',
      description: 'Link your coding platform profiles securely to start tracking',
    },
    {
      step: '2',
      title: 'Set Your Goals',
      description: 'Define your coding objectives and milestones',
    },
    {
      step: '3',
      title: 'Track & Analyze',
      description: 'Monitor your progress with detailed analytics and insights',
    },
  ];

  const testimonials = [
    {
      name: 'Alex Chen',
      role: 'Software Engineer at Google',
      content: 'CodeTracker helped me stay consistent with my coding practice. The insights are incredibly valuable!',
      avatar: '👨‍💻',
    },
    {
      name: 'Sarah Johnson',
      role: 'Full Stack Developer',
      content: 'The multi-platform support is amazing. I can track all my progress in one place.',
      avatar: '👩‍💻',
    },
    {
      name: 'Mike Rodriguez',
      role: 'Competitive Programmer',
      content: 'The leaderboard feature keeps me motivated to solve more problems every day.',
      avatar: '👨‍🎓',
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Track Your Coding <span className="text-blue-600">Progress</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Connect your coding platform accounts and monitor your progress across LeetCode, Codeforces, CodeChef, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="btn-primary text-center hover:shadow-lg transition-all"
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      className="btn-primary text-center hover:shadow-lg transition-all"
                    >
                      Get Started Free
                    </Link>
                    <Link
                      to="/login"
                      className="btn-secondary text-center hover:shadow-lg transition-all"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl blur-3xl opacity-30"></div>
                <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl">
                  <div className="space-y-4">
                    <div className="bg-gray-100 dark:bg-gray-700 h-20 rounded-lg flex items-center px-4">
                      <span className="text-3xl">📊</span>
                      <div className="ml-4 flex-1">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Rating</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">1850</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-700 h-20 rounded-lg flex items-center px-4">
                      <span className="text-3xl">✅</span>
                      <div className="ml-4 flex-1">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Problems Solved</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">427</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-700 h-20 rounded-lg flex items-center px-4">
                      <span className="text-3xl">🔥</span>
                      <div className="ml-4 flex-1">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">42 days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">
            Why Choose CodeTracker?
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Everything you need to track, analyze, and improve your coding journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card hover:shadow-xl transition-all">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Get started in three simple steps and begin tracking your coding progress today.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">
            What Our Users Say
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Join thousands of developers who trust CodeTracker for their coding journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-all">
                <div className="text-4xl mb-4">{testimonial.avatar}</div>
                <p className="text-gray-600 dark:text-gray-400 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {testimonial.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Track Your Progress?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of coders already using CodeTracker to monitor their growth.
          </p>
          {!user && (
            <Link
              to="/register"
              className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
            >
              Start Free Today
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
