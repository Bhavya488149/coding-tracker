import mongoose from 'mongoose';

const codingHandleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    platform: {
      type: String,
      enum: ['leetcode', 'codeforces', 'codechef', 'hackerrank'],
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    stats: {
      problemsSolved: {
        type: Number,
        default: 0,
      },
      rating: {
        type: Number,
        default: 0,
      },
      streak: {
        type: Number,
        default: 0,
      },
      ranking: {
        type: Number,
        default: 0,
      },
      lastUpdated: {
        type: Date,
        default: Date.now,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
codingHandleSchema.index({ userId: 1, platform: 1 }, { unique: true });

export default mongoose.model('CodingHandle', codingHandleSchema);
