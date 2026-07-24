
const Violation = require('../models/violation.js');

class SeatbeltRule {
  getName() {
    return 'Seatbelt Rule';
  }

  evaluate(observation) {
    if (!observation.seatbeltFastened) {
      return new Violation('Seatbelt not fastened', 100);
    }
    return null;
  }
}

module.exports = SeatbeltRule;