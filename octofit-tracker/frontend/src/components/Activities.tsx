import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = Record<string, unknown>;
const loadActivities = () => getJson<{ activities: Activity[] }>('/api/activities').then(({ activities }) => activities);

export default function Activities() {
  return <CapabilityCard title="Activities" description="Track student activity minutes and points." emptyText="No activities yet." loadItems={loadActivities} />;
}
