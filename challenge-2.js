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
    }

    get speedUS(){
        return this.speed / 1.6
    }

    set speedUS(speed){
        return this.speed = speed * 1.6

    }
}

const ford = new Car('Ford',120)