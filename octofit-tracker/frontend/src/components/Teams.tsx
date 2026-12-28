import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = Record<string, unknown>;
const loadTeams = () => getJson<{ teams: Team[] }>('/api/teams').then(({ teams }) => teams);

export default function Teams() {
  return <CapabilityCard title="Teams" description="Manage teams and members." emptyText="No teams yet." loadItems={loadTeams} />;
}
