

// implementation class

class ModelInteger extends Observable {
    static MIN = 0;
    static MAX = 10;

    #value = 0;

    //to protect from going out of the interval
    setValue(newValue){
        let number = Number(newValue);

        if(String(newValue).trim() !== '' && Number.isFinite(number)){
            number = Math.round(number);
            //backwards to keep either the value we have or incase we reach
            //the limit we keep ya 0 ya 10 
            number = Math.max(ModelInteger.MIN, number); 
            number = Math.min(ModelInteger.MAX, number);
            this.#value = number;
        }

        this.notifyObservers();
    }


    getValue(){
        return this.#value;
    }
    //before controlling interval
    // plus(){
    //     this.#value++;
    //     this.notifyObservers();
    // }

    // minus(){
    //     this.#value--;
    //     this.notifyObservers();
    // }

    //after controlling the interval
    plus(){
        this.setValue(this.#value + 1);
    }

    minus(){
        this.setValue(this.#value - 1);
    }

    //or verify if we can increment or decrem
    canIncrement(){
        return this.#value < ModelInteger.MAX;
    }

    canDecrement(){
        return this.#value > ModelInteger.MIN;
    }
}


class ModelActivation extends Observable {
    #active = true;

    isActive(){
        return this.#active;
    }

    setActive(active){
        this.#active = active;
        this.notifyObservers();
    }
}

