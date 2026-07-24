
const Violation = require('../models/violation.js');

class SpeedRule {
  getName() {
    return 'Speed Limit Rule';
  }

  evaluate(observation) {
    const limits = {
      TRUCK: 60,
      PRIVATE: 80,
      BUS: 70
    };

    const maxAllowed = limits[observation.carType] || 80;

    if (observation.speed > maxAllowed) {
      return new Violation(
        `speed of ${observation.speed} exceeded max allowed ${maxAllowed}`,
        300
      );
    }
    return null;
  }
}

module.exports = SpeedRule;