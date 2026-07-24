
class Fine {
  constructor(plateNumber, violations) {
    this.plateNumber = plateNumber;
    this.violations = violations;
  }

  getTotalAmount() {
    return this.violations.reduce((sum, v) => sum + v.fee, 0);
  }

  printFine() {
    console.log(`Traffic fine for car ${this.plateNumber}`);
    console.log(`Total amount: ${this.getTotalAmount()} EGP`);
    console.log(`Violations:`);
    this.violations.forEach(v => {
      console.log(`- ${v.description} : ${v.fee} EGP`);
    });
  }
}

module.exports = Fine;