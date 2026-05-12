export const hasReachedTimeout = (
  startTime: number, 
  duration: number
): { reached: boolean; left: string | null } => {
  const now = Math.floor(Date.now() / 1000);
  const secondsInMonth = 2_592_000;
  const timeToReach = startTime + (duration * secondsInMonth);
  
  const diff = timeToReach - now;

  let left: string | null = null;
  
  if (diff > 0) {
    const days = Math.floor(diff / 86400);
    const hours = Math.floor((diff % 86400) / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    const seconds = diff % 60;

    if (days > 0) {
      left = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    } else {
      left = `${hours}h ${minutes}m ${seconds}s`;
    }
  }

  return {
    reached: now >= timeToReach,
    left
  };
};