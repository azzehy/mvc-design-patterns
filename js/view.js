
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


    this.div.appendChild(this.buttonPlus);
    this.div.appendChild(this.buttonMinus);
    this.div.appendChild(this.textField);


    let nodeParent = document.querySelector('#outer');
    nodeParent.appendChild(this.div);
  }
}
