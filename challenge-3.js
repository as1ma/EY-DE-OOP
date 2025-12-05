const Car = function(make,speed){
    this.make = make
    this.speed = speed
}

Car.prototype.accelerate = function(){
    this.speed += 10
}

Car.prototype.brake = function(){
    this.speed -= 5
}

const EV = function(make,speed,charge){
    Car.call(this, make, speed)
    this.charge = charge
}

//linking the prototypes 
EV.prototype = Object.create(Car.prototype)
EV.prototype.chargeBattery = function(chargeTo) {
    this.charge = chargeTo
}
EV.prototype.accelerate = function(){
    this.speed += 20
    this.charge --
}

const tesla = new EV('Tesla', 120,23)
tesla.chargeBattery(30)
console.log(tesla)
