const QuRadar = require('./rader/Qurader.js');
const Observation = require('./models/observation.js');
const CarType = require('./models/cartype.js');
const SpeedRule = require('./rules/speedrule.js');
const SeatbeltRule = require('./rules/seatbeltrule.js');

function main() {
  const radar = new QuRadar();

  
  radar.addRule(new SeatbeltRule());
  radar.addRule(new SpeedRule());


  const obs1 = new Observation(
    'ABC1234',
    new Date(),
    CarType.PRIVATE,
    94,
    false
  );

  console.log('--- Processing Observation 1 ---');
  radar.processObservation(obs1);

  console.log('--- getAllPossibleFines ---');
  console.log(radar.getAllPossibleFines());

  console.log('--- Violated Rules Count ---');
  console.log(radar.getViolatedRulesCount());
}

main();