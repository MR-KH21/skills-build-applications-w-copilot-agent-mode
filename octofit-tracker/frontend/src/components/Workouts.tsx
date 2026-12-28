import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = Record<string, unknown>;
const userEmail = 'mona@example.com';
const loadSuggestions = () => getJson<{ suggestions: WorkoutSuggestion[] }>(
  `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`,
).then(({ suggestions }) => suggestions);

export default function Workouts() {
  return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." emptyText="No workout suggestions yet." loadItems={loadSuggestions} />;
}
