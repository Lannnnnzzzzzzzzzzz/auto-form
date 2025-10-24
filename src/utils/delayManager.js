const STORAGE_KEY = 'lnnform_usage';

export function getUsageInfo() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return {
      count: 0,
      lastUsed: null,
      isPremium: false,
    };
  }
  return JSON.parse(stored);
}

export function incrementUsage() {
  const info = getUsageInfo();
  info.count += 1;
  info.lastUsed = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
  return info;
}

export function upgradeToPremium() {
  const info = getUsageInfo();
  info.isPremium = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
  return info;
}

export function getDelayInfo() {
  const info = getUsageInfo();
  
  if (info.isPremium) {
    return {
      canUse: true,
      waitSeconds: 0,
      nextDelay: 0,
    };
  }

  if (info.count === 0) {
    return {
      canUse: true,
      waitSeconds: 0,
      nextDelay: 5 * 60, // 5 minutes for next use
    };
  }

  const delayMinutes = (info.count - 1) * 5; // 0, 5, 10, 15...
  const delayMs = delayMinutes * 60 * 1000;
  const timePassed = Date.now() - info.lastUsed;
  
  if (timePassed >= delayMs) {
    return {
      canUse: true,
      waitSeconds: 0,
      nextDelay: info.count * 5 * 60, // Next delay
    };
  }

  const remainingMs = delayMs - timePassed;
  return {
    canUse: false,
    waitSeconds: Math.ceil(remainingMs / 1000),
    nextDelay: info.count * 5 * 60,
  };
}

export function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes} menit ${secs} detik`;
}
