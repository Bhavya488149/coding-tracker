import React from 'react';

const ServicesPage = () => {
  const services = [
    {
      icon: '📊',
      title: 'Real-time Statistics',
      description: 'Get real-time statistics from your coding platforms with automatic updates',
      features: ['Live data sync', 'Problem tracking', 'Rating updates', 'Performance metrics'],
    },
    {
      icon: '🎯',
      title: 'Progress Analytics',
      description: 'Detailed analytics and insights to understand your coding journey',
      features: ['Growth charts', 'Trend analysis', 'Skill assessment', 'Goal tracking'],
    },
    {
      icon: '🔗',
      title: 'Multi-Platform Integration',
      description: 'Connect accounts from all major competitive programming platforms',
      features: ['LeetCode', 'Codeforces', 'CodeChef', 'HackerRank'],
    },
    {
      icon: '🏆',
      title: 'Community Leaderboard',
      description: 'Compete with other developers and see where you stand',
      features: ['Global rankings', 'Friend comparisons', 'Monthly contests', 'Achievements'],
    },
    {
      icon: '⚡',
      title: 'Smart Notifications',
      description: 'Get notified about your progress and upcoming contests',
      features: ['Progress alerts', 'Contest reminders', 'Milestone celebrations', 'Custom rules'],
    },
    {
      icon: '📱',
      title: 'Mobile Responsive',
      description: 'Access your coding stats on any device, anytime, anywhere',
      features: ['Mobile app', 'Responsive design', 'Offline mode', 'Push notifications'],
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive tools to help you master competitive programming
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card hover:shadow-lg transition-all">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Simple, Transparent Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="card">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Free</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Forever free</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Basic statistics
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Single platform
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Limited charts
                </li>
              </ul>
              <button className="w-full btn-secondary">Get Started</button>
            </div>

            {/* Pro Plan */}
            <div className="card ring-2 ring-blue-500 transform md:scale-105">
              <div className="bg-blue-500 text-white px-3 py-1 rounded-full inline-block mb-4 text-sm font-semibold">
                Popular
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Pro</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">$4.99/month</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  All Free features
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  All platforms
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Advanced analytics
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Leaderboard access
                </li>
              </ul>
              <button className="w-full btn-primary">Start Free Trial</button>
            </div>

            {/* Enterprise Plan */}
            <div className="card">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Enterprise</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Custom pricing</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  All Pro features
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  API access
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Priority support
                </li>
              </ul>
              <button className="w-full btn-secondary">Contact Sales</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
