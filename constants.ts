import { Mood } from './types';

export const MOODS: { label: Mood; emoji: string; value: number }[] = [
  { label: 'Excited', emoji: '🤩', value: 5 },
  { label: 'Happy', emoji: '😊', value: 4 },
  { label: 'Calm', emoji: '😌', value: 3 },
  { label: 'Neutral', emoji: '😐', value: 2 },
  { label: 'Stressed', emoji: '😫', value: 1 },
  { label: 'Sad', emoji: '😢', value: 0 },
];

export const ACTIVITIES = [
  'Trading', 'Workout', 'Reading', 'Meditation', 'Coding', 'Socializing', 'Gaming', 'Learning'
];

export const STRATEGIES = [
  'Scalp', 'Day Trade', 'Swing', 'Trend Following', 'Breakout', 'Reversal', 'HODL'
];

export const EMOTIONS = [
  'Disciplined', 'FOMO', 'Fear', 'Greed', 'Patient', 'Revenge', 'Confident', 'Hesitant'
];