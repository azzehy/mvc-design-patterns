

// implementation class

class ModelInteger extends Observable {
    #value = 0;

    


    getValue(){
        return this.#value;
    }
    //before
    plus(){
        this.#value++;
        this.notifyObservers();
    }

    minus(){
        this.#value--;
        this.notifyObservers();
    }



}

