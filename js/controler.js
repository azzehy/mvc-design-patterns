// sec1 print the value in the console
class PrintConsole extends Observer {
  update(observable, object) {
    // update the view
    console.log("value = " + observable.getValue());
  }
}

// sec3 writes the value in the text field
class UpdateTxt {
  constructor(view) {
    this.view = view;
  }

  update(observable, object) {
    this.view.textField.value = observable.getValue();
  }
}

// 4.2B: the ONLY place that decides what is enabled
class WidgetMediator {
  constructor(view, model, activation) {
    this.view = view;
    this.model = model;
    this.activation = activation;
  }

  update(observable, object) {
    // WE compute both no matter who called
    let active = this.activation.isActive();
    let canPlus = active && this.model.canIncrement();
    let canMinus = active && this.model.canDecrement();

    // + : button, menu item, right-click item
    this.view.buttonPlus.disabled = !canPlus;
    this.view.menuPlus.disabled = !canPlus;
    this.view.contextPlus.classList.toggle('disabled', !canPlus);

    // - : button, menu item, right-click item
    this.view.buttonMinus.disabled = !canMinus;
    this.view.menuMinus.disabled = !canMinus;
    this.view.contextMinus.classList.toggle('disabled', !canMinus);


    // field and slider: only depend on on/off
    this.view.textField.disabled = !active;
    this.view.slider.disabled = !active;
  }
}

// 4.2: ticks the checkbox according to the activation model
class UpdateCheckbox {
  constructor(view) {
    this.view = view;
  }

  update(observable, object) {
    this.view.checkbox.checked = observable.isActive();
  }
}

// // 4.3A moves the slider to the value
class UpdateSlider {
  constructor(view) {
    this.view = view;
  }

  update(observable, object) {
    this.view.slider.value = observable.getValue();
  }
}
class Controler {
  constructor(model) {
    this.view = new View(ModelInteger.MIN, ModelInteger.MAX);
    this.model = model;
    this.activation = new ModelActivation();

    // ############## update observers ##############
    this.model.addObserver(new PrintConsole());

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

    //  action only change the models
    this.view.buttonPlus.addEventListener("click", () => this.model.plus());

    this.view.buttonMinus.addEventListener("click", () => this.model.minus());

    this.view.textField.addEventListener("change", () =>
      this.model.setValue(this.view.textField.value),
    );

    //here we specifiy the activation desactivation action of the modelActivation
    this.view.checkbox.addEventListener("change", () =>
      this.activation.setActive(this.view.checkbox.checked),
    );

    this.view.slider.addEventListener("input", () =>
      this.model.setValue(this.view.slider.value),
    );

    //the menu actio
    this.view.menuPlus.addEventListener("click", () => this.model.plus());
    this.view.menuMinus.addEventListener("click", () => this.model.minus());

    // tooltips----------------------
    this.view.contextPlus.addEventListener("click", () => this.model.plus());
    this.view.contextMinus.addEventListener("click", () => this.model.minus());

    // open&close: right-click anywhere inside this band
    this.view.div.addEventListener("contextmenu", (event) => {
      event.preventDefault(); // hide the browser's own menu
      this.view.showContextMenu(event.clientX, event.clientY); // mouse position
    });

    // close: any left-click on the page
    document.addEventListener("click", () => this.view.hideContextMenu());

    // close: right-click in ANOTHER band
    document.addEventListener("contextmenu", (event) => {
      if (!this.view.div.contains(event.target)) {
        this.view.hideContextMenu();
      }
    });
  }
}
// we have widgets -> actions -> model -> observers -> widgets
