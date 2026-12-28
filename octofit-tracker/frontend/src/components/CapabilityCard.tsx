import { useEffect, useState } from 'react';

type Props = {
  title: string;
  description: string;
  emptyText: string;
  loadItems: () => Promise<ApiRecord[]>;
};
type ApiRecord = Record<string, unknown>;

function displayValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(', ');
  if (value !== null && typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export function CapabilityCard({ title, description, emptyText, loadItems }: Props) {
  const [items, setItems] = useState<ApiRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    loadItems()
      .then((responseItems) => {
        if (!Array.isArray(responseItems)) throw new Error(`Invalid ${title.toLowerCase()} response`);
        if (active) setItems(responseItems);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Unknown error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loadItems, title]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!loading && error && <p role="alert">Unable to load {title.toLowerCase()}: {error}</p>}
        {!loading && !error && items.length === 0 && <p>{emptyText}</p>}
        {!loading && !error && items.length > 0 && (
          <ul>
            {items.map((item, index) => (
              <li key={String(item._id ?? index)}>
                {Object.entries(item)
                  .filter(([key]) => key !== '_id' && key !== '__v')
                  .map(([key, value]) => `${key}: ${displayValue(value)}`)
                  .join(' · ')}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
