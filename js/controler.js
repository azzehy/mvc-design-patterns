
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

//class update for buttons that icremetn and decremetn
class UpdateButtons{
  constructor(view){
    this.view = view;
  }

  update(observable, object){
    this.view.buttonPlus.disabled = !observable.canIncrement();
    this.view.buttonMinus.disabled = !observable.canDecrement();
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
// to disable everything that can change the number leave onlly checkbox
class UpdateActivation {
  constructor(view){
    this.view = view;
  }

  update(observable, object){
    let disabled = !observable.isActive();
    this.view.buttonPlus.disabled = disabled;
    this.view.buttonMinus.disabled = disabled;
    this.view.textField.disabled = disabled;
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

      //for buttons(deja disablinaha b value interval db button is disabled)
      let updateButtons = new UpdateButtons(this.view);
      this.model.addObserver(updateButtons);
      updateButtons.update(this.model);

      //we implemetn the update for checkbox and activatoion
      let updateCheckbox = new UpdateCheckbox(this.view);
      this.activation.addObserver(updateCheckbox);
      updateCheckbox.update(this.activation);

      let updateActivation = new UpdateActivation(this.view);
      this.activation.addObserver(updateActivation);
      updateActivation.update(this.activation);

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

//problems withoout mediator is 
//bar 1 when reaching 10 as max and then unticking it the plus button comes back to life
//and when unticking a bar we can still modify its number from the other bar
// let mediator  = new MediatorActivation

