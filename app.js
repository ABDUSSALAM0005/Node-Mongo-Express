const math = require('./math');
console.log(math.PI)

console.log(math.square(2))

console.log(math.add(2,3))

const games = require('./dirRequire')
console.log("Required a whole directory", games)