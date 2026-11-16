// utils classes

class Observable {
  #observers = [];

  constructor(){
    if(this.constructor == Observable){
      throw new Error("Abstract class cant be instantiated");
    }
  }

  addObserver(observer){
    this.#observers.push(observer);
    return true;
  }

  notifyObservers(object = null){
    for (const observer of this.#observers) {
      observer.update(this, object);
      }
  }

  clearObservers(){
    this.#observers = [];
  }

  removeObserver(observer){
    //...
  }
}

class Observer {
  update(observable, object){
    // throw new Error(`must implement update(observable, obj)`);
    
  }
}
