export async function getMonitoreo(page: number = 1, q: string = '') {
  try {
    const params = new URLSearchParams({ page: String(page) });
    if (q.trim()) params.set('q', q.trim());
    const res = await fetch(`/api/monitoreo?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Error proxy monitoreo:', await res.text());
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error('Failed to fetch monitoreo:', error);
    return null;
  }
}
