class Car {
    constructor(make,speed){
        this.make = make
        this.speed = speed
    }

    accelerate(){
        return this.speed += 10
    }

    brake(){
        return this.speed -= 5
        return this
    }

    get speedUS(){
        return this.speed / 1.6
    }

    set speedUS(speed){
        return this.speed = speed * 1.6

    }
}
 
class EV extends Car{
    #charge;

    constructor(make,speed,charge){
        super(make,speed)
        this.#charge = charge
    }

    chargeBattery(chargeTo){
        this.#charge = chargeTo
        return this
    }

    accelerate(){
        this.speed += 20
        this.#charge -- 
        return this
    }
}


const rivian = new EV('Rivian', 120, 23)

rivian
.accelerate()
.accelerate()
.brake()
.chargeBattery()