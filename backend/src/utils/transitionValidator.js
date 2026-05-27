const isValidTransition = (currentStatus, newStatus) => {
  const allowedTransitions = {
    open: ["in_progress"],
    in_progress: ["open", "resolved"],
    resolved: ["in_progress", "closed"],
    closed: ["resolved"],
  };

  return allowedTransitions[currentStatus]?.includes(newStatus);
};

module.exports = {
  isValidTransition,
};