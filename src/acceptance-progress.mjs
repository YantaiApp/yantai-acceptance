export function summarizeAcceptance(items) {
  if (!Array.isArray(items)) {
    throw new TypeError('验收项必须为数组');
  }

  const validItems = items.every((item) => {
    return item && (item.status === 'done' || item.status === 'pending');
  });

  if (!validItems) {
    throw new TypeError('每个验收项的状态必须为 done 或 pending');
  }

  const total = items.length;
  const completed = items.filter((item) => item.status === 'done').length;

  return {
    total,
    completed,
    remaining: total - completed,
  };
}
