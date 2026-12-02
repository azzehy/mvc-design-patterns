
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
    let canPlus = active && this.model.canIncrement();
    let canMinus = active && this.model.canDecrement();

    this.view.buttonPlus.disabled = !canPlus;
    this.view.buttonMinus.disabled = !canMinus;
    this.view.menuPlus.disabled = !canPlus;
    this.view.menuMinus.disabled = !canMinus;
    this.view.textField.disabled = !active;
    this.view.slider.disabled = !active;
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


// slider controller
class UpdateSlider {
  constructor(view){
    this.view = view;
  }

  update(observable, object){
    this.view.slider.value = observable.getValue();
  }
}
class Controler {

  constructor(model){

      this.view = new View(ModelInteger.MIN, ModelInteger.MAX);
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

      // to contrrol both activation and buttons
      let mediator = new WidgetMediator(this.view, this.model, this.activation);
      this.model.addObserver(mediator);
      this.activation.addObserver(mediator);
      mediator.update();

      //to add duncs to slider 
      let updateSlider = new UpdateSlider(this.view);
      this.model.addObserver(updateSlider);
      updateSlider.update(this.model);

      //  action
      this.view.buttonPlus.addEventListener('click', 
        () => this.model.plus()
      );
      
      this.view.buttonMinus.addEventListener('click', 
        () => this.model.minus()
      );

      this.view.textField.addEventListener('change', 
        () => this.model.setValue(this.view.textField.value)
      );
      
      //here we specifiy the activation desactivation action of the modelActivation
      this.view.checkbox.addEventListener('change',
        () => this.activation.setActive(this.view.checkbox.checked)
      );

      this.view.slider.addEventListener('input',
        () => this.model.setValue(this.view.slider.value)
      );

      //the menu actio
      this.view.menuPlus.addEventListener('click',
        () => this.model.plus()
      );
      this.view.menuMinus.addEventListener('click',
        () => this.model.minus()
      );
  }
}
// we have widgets -> actions -> model -> observers -> widgets