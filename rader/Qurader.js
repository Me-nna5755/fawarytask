const Fine = require('../models/fine.js');

class QuRadar {
  constructor() {
    this.rules = [];
    this.fines = [];
    this.violatedRulesCount = {};
  }

  addRule(rule) {
    this.rules.push(rule);
  }

  processObservation(observation) {
    const violations = [];

    for (const rule of this.rules) {
      const violation = rule.evaluate(observation);
      if (violation) {
        violations.push(violation);
        
        const ruleName = rule.getName();
        this.violatedRulesCount[ruleName] = (this.violatedRulesCount[ruleName] || 0) + 1;
      }
    }

    if (violations.length > 0) {
      const fine = new Fine(observation.plateNumber, violations);
      this.fines.push(fine);
      fine.printFine();
    }
  }

  getAllPossibleFines() {
    const finesMap = {};
    for (const fine of this.fines) {
      finesMap[fine.plateNumber] = (finesMap[fine.plateNumber] || 0) + fine.getTotalAmount();
    }
    return finesMap;
  }

  getViolatedRulesCount() {
    return this.violatedRulesCount;
  }
}

module.exports = QuRadar;