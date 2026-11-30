//create wdgets and store them in attributes
class View {

  constructor(){

    this.div = document.createElement('div');

    this.div.classList.add('bottom');
    
    this.buttonPlus = document.createElement('button');
    this.buttonPlus.textContent = '+';
    this.buttonPlus.classList.add('button');

    
    this.buttonMinus = document.createElement('button');
    this.buttonMinus.textContent = '-';
    this.buttonMinus.classList.add('button');

    this.textField = document.createElement('input');
    this.textField.type = 'text';
    this.textField.classList.add('textField');

    this.label = document.createElement('label');
    this.label.textContent = 'Activation ';
    this.label.classList.add('label');

    this.checkbox = document.createElement('input');
    this.checkbox.type = 'checkbox';
    this.label.appendChild(this.checkbox); //the box inside label

    this.div.appendChild(this.buttonPlus);
    this.div.appendChild(this.buttonMinus);
    this.div.appendChild(this.textField);
    this.div.appendChild(this.label);


    let nodeParent = document.querySelector('#outer');
    nodeParent.appendChild(this.div);
  }
}
