import User from '../models/User.js';
import CodingHandle from '../models/CodingHandle.js';

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.getPublicProfile());
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
export const updateProfile = async (req, res) => {
  try {
    const { name, bio, profilePicture } = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (profilePicture) user.profilePicture = profilePicture;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: user.getPublicProfile(),
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get user stats
export const getStats = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get coding handles
    const handles = await CodingHandle.find({ userId: req.userId });

    // Calculate aggregated stats
    let totalProblems = 0;
    let totalRating = 0;
    let maxStreak = 0;

    handles.forEach(handle => {
      totalProblems += handle.stats.problemsSolved || 0;
      totalRating += handle.stats.rating || 0;
      maxStreak = Math.max(maxStreak, handle.stats.streak || 0);
    });

    const stats = {
      totalProblems,
      platformsConnected: handles.length,
      streak: maxStreak,
      avgRating: handles.length > 0 ? Math.round(totalRating / handles.length) : 0,
    };

    res.json(stats);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: error.message });
  }
};
