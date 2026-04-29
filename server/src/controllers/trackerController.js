import CodingHandle from '../models/CodingHandle.js';
import Problem from '../models/Problem.js';
import { fetchPlatformStats } from '../utils/platformAPI.js';

// Add or update handles
export const addHandles = async (req, res) => {
  try {
    const { leetcode, codeforces, codechef, hackerrank } = req.body;

    const platforms = ['leetcode', 'codeforces', 'codechef', 'hackerrank'];
    const updatedHandles = [];

    for (const platform of platforms) {
      const username = req.body[platform];

      if (username) {
        // Check if handle already exists
        let handle = await CodingHandle.findOne({
          userId: req.userId,
          platform,
        });

        if (!handle) {
          handle = new CodingHandle({
            userId: req.userId,
            platform,
            username,
          });
        } else {
          handle.username = username;
        }

        await handle.save();
        updatedHandles.push(handle);
      }
    }

    res.json({
      message: 'Handles saved successfully',
      handles: updatedHandles,
    });
  } catch (error) {
    console.error('Add handles error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get handles for current user
export const getHandles = async (req, res) => {
  try {
    const handles = await CodingHandle.find({ userId: req.userId });

    const result = {
      leetcode: '',
      codeforces: '',
      codechef: '',
      hackerrank: '',
    };

    handles.forEach(handle => {
      result[handle.platform] = handle.username;
    });

    res.json(result);
  } catch (error) {
    console.error('Get handles error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Fetch stats from coding platforms
export const fetchStats = async (req, res) => {
  try {
    const handles = await CodingHandle.find({ userId: req.userId });

    const result = {
      leetcode: null,
      codeforces: null,
      codechef: null,
      hackerrank: null,
      platforms: [],
    };

    for (const handle of handles) {
      try {
        const stats = await fetchPlatformStats(handle.platform, handle.username);

        if (stats) {
          result[handle.platform] = stats;
          result.platforms.push({
            name: handle.platform.charAt(0).toUpperCase() + handle.platform.slice(1),
            ...stats,
          });

          // Update handle stats
          handle.stats = {
            problemsSolved: stats.solved,
            rating: stats.rating,
            ranking: stats.ranking,
            lastUpdated: new Date(),
          };

          await handle.save();
        }
      } catch (error) {
        console.error(`Error fetching ${handle.platform} stats:`, error.message);
      }
    }

    console.log('Returning stats:', result);
    res.json(result);
  } catch (error) {
    console.error('Fetch stats error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Update single handle
export const updateHandle = async (req, res) => {
  try {
    const { platform } = req.params;
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ message: 'Username is required' });
    }

    let handle = await CodingHandle.findOne({
      userId: req.userId,
      platform,
    });

    if (!handle) {
      handle = new CodingHandle({
        userId: req.userId,
        platform,
        username,
      });
    } else {
      handle.username = username;
    }

    await handle.save();

    res.json({
      message: `${platform} handle updated successfully`,
      handle,
    });
  } catch (error) {
    console.error('Update handle error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Delete handle
export const deleteHandle = async (req, res) => {
  try {
    const { platform } = req.params;

    const result = await CodingHandle.findOneAndDelete({
      userId: req.userId,
      platform,
    });

    if (!result) {
      return res.status(404).json({ message: 'Handle not found' });
    }

    res.json({ message: `${platform} handle deleted successfully` });
  } catch (error) {
    console.error('Delete handle error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Problem Management Controllers

// Add a new problem
export const addProblem = async (req, res) => {
  try {
    const { name, platform, difficulty, status, topic, notes } = req.body;

    const problem = new Problem({
      userId: req.userId,
      name,
      platform,
      difficulty,
      status,
      topic,
      notes,
      solvedDate: status === 'solved' ? new Date() : null,
    });

    await problem.save();

    res.status(201).json({
      message: 'Problem added successfully',
      problem,
    });
  } catch (error) {
    console.error('Add problem error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get all problems for user
export const getProblems = async (req, res) => {
  try {
    const problems = await Problem.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(problems);
  } catch (error) {
    console.error('Get problems error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Update a problem
export const updateProblem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, platform, difficulty, status, topic, notes } = req.body;

    const problem = await Problem.findOneAndUpdate(
      { _id: id, userId: req.userId },
      {
        name,
        platform,
        difficulty,
        status,
        topic,
        notes,
        solvedDate: status === 'solved' ? new Date() : null,
      },
      { new: true }
    );

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    res.json({
      message: 'Problem updated successfully',
      problem,
    });
  } catch (error) {
    console.error('Update problem error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Delete a problem
export const deleteProblem = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Problem.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!result) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    res.json({ message: 'Problem deleted successfully' });
  } catch (error) {
    console.error('Delete problem error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get problem statistics
export const getProblemStats = async (req, res) => {
  try {
    const problems = await Problem.find({ userId: req.userId });

    const stats = {
      total: problems.length,
      solved: problems.filter(p => p.status === 'solved').length,
      pending: problems.filter(p => p.status === 'pending').length,
      attempted: problems.filter(p => p.status === 'attempted').length,
      byDifficulty: {
        easy: problems.filter(p => p.difficulty === 'easy').length,
        medium: problems.filter(p => p.difficulty === 'medium').length,
        hard: problems.filter(p => p.difficulty === 'hard').length,
      },
      byPlatform: {},
      streak: calculateStreak(problems),
      recentActivity: problems.slice(0, 5).map(p => ({
        name: p.name,
        status: p.status,
        difficulty: p.difficulty,
        date: p.updatedAt,
      })),
    };

    // Count by platform
    problems.forEach(problem => {
      stats.byPlatform[problem.platform] = (stats.byPlatform[problem.platform] || 0) + 1;
    });

    res.json(stats);
  } catch (error) {
    console.error('Get problem stats error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get AI suggestion
export const getAISuggestion = async (req, res) => {
  try {
    const problems = await Problem.find({ userId: req.userId });

    const solved = problems.filter(p => p.status === 'solved');
    const pending = problems.filter(p => p.status === 'pending');

    // Analyze weak areas
    const solvedByDifficulty = {
      easy: solved.filter(p => p.difficulty === 'easy').length,
      medium: solved.filter(p => p.difficulty === 'medium').length,
      hard: solved.filter(p => p.difficulty === 'hard').length,
    };

    const totalByDifficulty = {
      easy: problems.filter(p => p.difficulty === 'easy').length,
      medium: problems.filter(p => p.difficulty === 'medium').length,
      hard: problems.filter(p => p.difficulty === 'hard').length,
    };

    // Find weakest difficulty
    let weakestDifficulty = 'medium'; // default
    let minRatio = 1;

    for (const diff of ['easy', 'medium', 'hard']) {
      const ratio = totalByDifficulty[diff] > 0 ? solvedByDifficulty[diff] / totalByDifficulty[diff] : 0;
      if (ratio < minRatio) {
        minRatio = ratio;
        weakestDifficulty = diff;
      }
    }

    // Suggest based on weak areas
    let suggestion = '';

    if (solved.length === 0) {
      suggestion = 'Start with some Easy problems to build confidence!';
    } else if (solvedByDifficulty.medium < solvedByDifficulty.easy) {
      suggestion = `You solved fewer Medium problems. Try Medium ${getRandomTopic()} problems!`;
    } else if (solvedByDifficulty.hard < solvedByDifficulty.medium * 0.5) {
      suggestion = 'Challenge yourself with some Hard problems!';
    } else {
      suggestion = `Great progress! Try more ${weakestDifficulty} problems to balance your skills.`;
    }

    res.json({
      suggestion,
      weakArea: weakestDifficulty,
      stats: {
        solvedByDifficulty,
        totalByDifficulty,
      },
    });
  } catch (error) {
    console.error('Get AI suggestion error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Helper function to calculate streak
function calculateStreak(problems) {
  const solvedProblems = problems
    .filter(p => p.status === 'solved' && p.solvedDate)
    .sort((a, b) => new Date(b.solvedDate) - new Date(a.solvedDate));

  if (solvedProblems.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let currentDate = new Date(today);

  for (const problem of solvedProblems) {
    const solvedDate = new Date(problem.solvedDate);
    solvedDate.setHours(0, 0, 0, 0);

    if (solvedDate.getTime() === currentDate.getTime()) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else if (solvedDate.getTime() < currentDate.getTime()) {
      // Gap in streak
      break;
    }
  }

  return streak;
}

// Helper function to get random topic
function getRandomTopic() {
  const topics = ['Array', 'String', 'Linked List', 'Tree', 'Graph', 'Dynamic Programming', 'Greedy'];
  return topics[Math.floor(Math.random() * topics.length)];
}
