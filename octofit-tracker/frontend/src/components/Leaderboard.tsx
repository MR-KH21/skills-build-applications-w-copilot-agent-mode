import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = Record<string, unknown>;
const loadLeaderboard = () => getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard').then(({ leaderboard }) => leaderboard);

export default function Leaderboard() {
  return <CapabilityCard title="Leaderboard" description="Compare team point totals." emptyText="No leaderboard rankings yet." loadItems={loadLeaderboard} />;
}
