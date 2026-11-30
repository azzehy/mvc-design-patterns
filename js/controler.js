
class PrintConsole extends Observer{
  update(observable, object){
    // update the view
    console.log("value = "+ observable.getValue());
  }
}

// class Update for text field number
class UpdateTxt {
  constructor(view){
    this.view = view;
  }

  update(observable, object){
    this.view.textField.value = observable.getValue();
  }

  
}
class WidgetMediator {
  constructor(view, model, activation){
    this.view = view;
    this.model = model;
    this.activation = activation;
  }

  update(observable, object){
    // WE compute bith no matter who called
    let active = this.activation.isActive();

    this.view.buttonPlus.disabled  = !(active && this.model.canIncrement());
    this.view.buttonMinus.disabled = !(active && this.model.canDecrement());
    this.view.textField.disabled   = !active;
  }
}

//class update for the state of checkbox
class UpdateCheckbox {
  constructor(view){
    this.view = view;
  }

  update(observable, object){
    this.view.checkbox.checked = observable.isActive();
  }
}

class Controler {

  constructor(model){

      this.view = new View();
      this.model = model;
      this.model.addObserver(new PrintConsole());
      this.activation = new ModelActivation();
    
      // ############## update ##############
      //for text field
      let updateText = new UpdateTxt(this.view);
      this.model.addObserver(updateText);
      updateText.update(this.model);

      //we implemetn the update for checkbox and activatoion
      let updateCheckbox = new UpdateCheckbox(this.view);
      this.activation.addObserver(updateCheckbox);
      updateCheckbox.update(this.activation);

      let mediator = new WidgetMediator(this.view, this.model, this.activation);
      this.model.addObserver(mediator);
      this.activation.addObserver(mediator);
      mediator.update();

      //  action
      this.view.buttonPlus.addEventListener('click', 
        () => this.model.plus());
      this.view.buttonMinus.addEventListener('click', 
        () => this.model.minus());

      this.view.textField.addEventListener('change', 
        () => this.model.setValue(this.view.textField.value));
      
      //here we specifiy the activation desactivation action of the modelActivation
      this.view.checkbox.addEventListener('change',
        () => this.activation.setActive(this.view.checkbox.checked));
  }
}
// we have widgets -> actions -> model -> observers -> widgets