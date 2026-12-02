//create wdgets and store them in attributes
class View {

  constructor(minValue, maxValue){

    this.div = document.createElement('div');

    this.div.classList.add('bottom');

    //the menu
    this.menu = document.createElement('details');
    this.menu.classList.add('view-menu');

    let summary = document.createElement('summary');
    summary.textContent = 'Menu';
    this.menu.appendChild(summary);

    let menuItems = document.createElement('div');
    menuItems.classList.add('view-menu-items');
    this.menu.appendChild(menuItems);

    this.menuPlus = document.createElement('button');
    this.menuPlus.textContent = 'Increase';
    menuItems.appendChild(this.menuPlus);

    this.menuMinus = document.createElement('button');
    this.menuMinus.textContent = 'Decrease';
    menuItems.appendChild(this.menuMinus);
    
    this.buttonPlus = document.createElement('button');
    this.buttonPlus.textContent = '+';
    this.buttonPlus.classList.add('button');

    
    this.buttonMinus = document.createElement('button');
    this.buttonMinus.textContent = '-';
    this.buttonMinus.classList.add('button');

    this.textField = document.createElement('input');
    this.textField.type = 'text';
    this.textField.classList.add('textField');

    this.slider = document.createElement('input');
    this.slider.type = 'range';
    this.slider.min = minValue;
    this.slider.max = maxValue;
    this.slider.step = 1;
    this.slider.classList.add('slider');


    this.label = document.createElement('label');
    this.label.textContent = 'Activation ';
    this.label.classList.add('label');

    this.checkbox = document.createElement('input');
    this.checkbox.type = 'checkbox';
    this.label.appendChild(this.checkbox); //the box inside label

    this.div.appendChild(this.menu);
    this.div.appendChild(this.buttonPlus);
    this.div.appendChild(this.buttonMinus);
    this.div.appendChild(this.textField);
    this.div.appendChild(this.label);
    this.div.appendChild(this.slider);


    let nodeParent = document.querySelector('#outer');
    nodeParent.appendChild(this.div);
  }
}
