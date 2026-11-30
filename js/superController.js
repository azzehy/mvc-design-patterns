class SuperController{
    constructor(){
        this.modelOne = new ModelInteger();
        this.modelTwo = new ModelInteger();

        let synchronize = new UpdateSynchronize(this.modelOne, this.modelTwo);
        this.modelOne.addObserver(synchronize);
        this.modelTwo.addObserver(synchronize);
        synchronize.update(this.modelOne);


        this.controllerOne = new Controler(this.modelOne);
        this.controllerTwo = new Controler(this.modelTwo);

    }
}

class UpdateSynchronize{
    static SUM = 10;

    constructor(modelOne, modelTwo){
        this.modelOne = modelOne;
        this.modelTwo = modelTwo;
    }

    update(observable, object){
        //we need to know which model that changed so we could update the other one
        let other = (observable === this.modelOne) ? this.modelTwo : this.modelOne;
        let target = UpdateSynchronize.SUM - observable.getValue();

        if(other.getValue() !== target){
            other.setValue(target);
        }
    }
}