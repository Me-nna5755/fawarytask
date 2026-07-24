class Observation {
  constructor(plateNumber, date, carType, speed, seatbeltFastened) {
    this.plateNumber = plateNumber;
    this.date = date;
    this.carType = carType;
    this.speed = speed;
    this.seatbeltFastened = seatbeltFastened;
  }
}

module.exports = Observation;