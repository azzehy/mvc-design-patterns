
class PrintConsole extends Observer{
  update(observable, object){
    // update the view
    console.log("value = "+ observable.getValue());
  }
}

// class Update
class UpdateTxt {
  constructor(view){
    this.view = view;
  }

  update(observable, object){
    this.view.textField.value = observable.getValue();
  }

  
}

class Controler {

  constructor(model){

      this.view = new View();
      this.model = model;
      this.model.addObserver(new PrintConsole())

      // update
      let updateText = new UpdateTxt(this.view);
      this.model.addObserver(updateText);
      updateText.update(this.model);

      //  action
      this.view.buttonPlus.addEventListener('click', () => this.model.plus());
      this.view.buttonMinus.addEventListener('click', () => this.model.minus());

      this.view.textField.addEventListener('change', () => this.model.setValue(this.view.textField.value));

  }
}
