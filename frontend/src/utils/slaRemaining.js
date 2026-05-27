const SLA_LIMITS = {
  low: 72 * 60,
  medium: 24 * 60,
  high: 4 * 60,
  urgent: 1 * 60,
};

const slaRemaining = (
  priority,
  ageMinutes
) => {

  const remaining =
    SLA_LIMITS[priority] -
    ageMinutes;

  if (remaining <= 0) {
    return "Breached";
  }

  const hours = Math.floor(
    remaining / 60
  );

  const mins = remaining % 60;

  if (hours === 0) {
    return `${mins}m left`;
  }

  return `${hours}h ${mins}m left`;
};

export default slaRemaining;