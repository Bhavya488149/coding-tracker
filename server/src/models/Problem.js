import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    platform: {
      type: String,
      enum: ['leetcode', 'gfg', 'codeforces', 'codechef', 'hackerrank', 'other'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    status: {
      type: String,
      enum: ['solved', 'pending', 'attempted'],
      default: 'pending',
    },
    topic: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
    solvedDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
problemSchema.index({ userId: 1, status: 1 });
problemSchema.index({ userId: 1, difficulty: 1 });
problemSchema.index({ userId: 1, platform: 1 });

export default mongoose.model('Problem', problemSchema);