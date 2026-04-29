import axios from 'axios';

const axiosInstance = axios.create({
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0 (compatible; CodingTracker/1.0; +https://example.com)',
  },
  timeout: 10000, // 10 second timeout
});

// Fetch LeetCode stats using proxy API
export const fetchLeetCodeStats = async (username) => {
  try {
    // Using leetcode-stats-api.herokuapp.com as suggested
    const response = await axiosInstance.get(`https://leetcode-stats-api.herokuapp.com/${username}`);
    const data = response.data;

    if (!data || data.status === 'error') return null;

    return {
      solved: data.totalSolved || 0,
      rating: data.rating || 0,
      ranking: data.ranking || 0,
      streak: data.streak || 0,
    };
  } catch (error) {
    console.error('LeetCode API error:', error.message);
    // The proxy API may be down or rate-limited
    // In production, you might want to implement web scraping or use a different proxy
    console.log('LeetCode proxy API unavailable. Consider implementing web scraping or using a different service.');
    return null;
  }
};

// Fetch Codeforces stats (official API - should work)
export const fetchCodeforcesStats = async (username) => {
  try {
    const response = await axiosInstance.get(`https://codeforces.com/api/user.info?handles=${username}`);
    const user = response.data?.result?.[0];

    if (!user) return null;

    // Get solved count from user status
    let solvedCount = 0;
    try {
      const submissionsRes = await axiosInstance.get(
        `https://codeforces.com/api/user.status?handle=${username}&from=1&count=10000`
      );

      const solvedProblems = new Set();
      submissionsRes.data.result?.forEach(submission => {
        if (submission.verdict === 'OK') {
          solvedProblems.add(`${submission.problem.contestId}-${submission.problem.index}`);
        }
      });
      solvedCount = solvedProblems.size;
    } catch (subError) {
      console.log('Could not fetch submission count for Codeforces');
      solvedCount = 0;
    }

    return {
      solved: solvedCount,
      rating: user.rating || 0,
      ranking: user.rank || 'unrated',
      streak: 0, // Codeforces doesn't provide streak info easily
    };
  } catch (error) {
    console.error('Codeforces API error:', error.message);
    return null;
  }
};

// Fetch CodeChef stats (using alternative API or scraping)
export const fetchCodeChefStats = async (username) => {
  try {
    // CodeChef doesn't have a reliable public API
    // In a production app, you might implement web scraping with puppeteer
    // For now, we'll return null to indicate no data available
    console.log('CodeChef API not implemented - no reliable public API available');
    return null;
  } catch (error) {
    console.error('CodeChef API error:', error.message);
    return null;
  }
};

// Fetch HackerRank stats
export const fetchHackerRankStats = async (username) => {
  try {
    // HackerRank has very limited public API access
    // For now, return null or use a proxy if available
    console.log('HackerRank API not implemented - limited public access');
    return null;
  } catch (error) {
    console.error('HackerRank API error:', error.message);
    return null;
  }
};

// Generic function to fetch stats from any platform
export const fetchPlatformStats = async (platform, username) => {
  switch (platform.toLowerCase()) {
    case 'leetcode':
      return await fetchLeetCodeStats(username);
    case 'codeforces':
      return await fetchCodeforcesStats(username);
    case 'codechef':
      return await fetchCodeChefStats(username);
    case 'hackerrank':
      return await fetchHackerRankStats(username);
    default:
      return null;
  }
};
