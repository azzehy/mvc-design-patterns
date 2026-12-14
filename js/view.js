//create wdgets and store them in attributes
class View {
  constructor(minValue, maxValue) {
    this.div = document.createElement("div");

    this.div.classList.add("bottom");

    //the menu
    this.menu = document.createElement("details");
    this.menu.classList.add("view-menu");

    let summary = document.createElement("summary");
    summary.textContent = $.i18n("menu-title");
    this.menu.appendChild(summary);

    let menuItems = document.createElement("div");
    menuItems.classList.add("view-menu-items");
    this.menu.appendChild(menuItems);

    this.menuPlus = document.createElement("button");
    this.menuPlus.textContent = $.i18n("action-plus");
    menuItems.appendChild(this.menuPlus);

    this.menuMinus = document.createElement("button");
    this.menuMinus.textContent = $.i18n("action-minus");
    menuItems.appendChild(this.menuMinus);

    // plus and minus buttons
    this.buttonPlus = document.createElement("button");
    this.buttonPlus.textContent = "+";
    this.buttonPlus.classList.add("button");

    this.buttonMinus = document.createElement("button");
    this.buttonMinus.textContent = "-";
    this.buttonMinus.classList.add("button");

    // text field
    this.textField = document.createElement("input");
    this.textField.type = "text";
    this.textField.classList.add("textField");

    // slider
    this.slider = document.createElement("input");
    this.slider.type = "range";
    this.slider.min = minValue;
    this.slider.max = maxValue;
    this.slider.step = 1;
    this.slider.classList.add("slider");

    // activation checkbox
    this.label = document.createElement("label");
    this.label.textContent = $.i18n("activation-label");
    this.label.classList.add("label");

    this.checkbox = document.createElement("input");
    this.checkbox.type = "checkbox";
    this.label.appendChild(this.checkbox); //the box inside label

    // right-click menu
    this.contextMenu = document.createElement("div");
    this.contextMenu.classList.add("menu"); // starter CSS: hidden, floating

    let options = document.createElement("ul");
    options.classList.add("menu-options");
    this.contextMenu.appendChild(options);

    this.contextPlus = document.createElement("li");
    this.contextPlus.textContent = $.i18n("action-plus");
    this.contextPlus.classList.add("menu-option");
    options.appendChild(this.contextPlus);

    this.contextMinus = document.createElement("li");
    this.contextMinus.textContent = $.i18n("action-minus");
    this.contextMinus.classList.add("menu-option");
    options.appendChild(this.contextMinus);

    // tooltips
    this.buttonPlus.title = $.i18n("action-plus-tooltip");
    this.buttonMinus.title = $.i18n("action-minus-tooltip");
    this.menuPlus.title = $.i18n("action-plus-tooltip");
    this.menuMinus.title = $.i18n("action-minus-tooltip");
    this.contextPlus.title = $.i18n("action-plus-tooltip");
    this.contextMinus.title = $.i18n("action-minus-tooltip");
    this.textField.title = $.i18n("text-field-tooltip", minValue, maxValue); // fills $1 and $2
    this.slider.title = $.i18n("slider-tooltip");
    this.checkbox.title = $.i18n("activation-tooltip");

    this.div.appendChild(this.menu);
    this.div.appendChild(this.buttonPlus);
    this.div.appendChild(this.buttonMinus);
    this.div.appendChild(this.textField);
    this.div.appendChild(this.label);
    this.div.appendChild(this.slider);
    this.div.appendChild(this.contextMenu); // invisible until right click

    let nodeParent = document.querySelector("#outer");
    nodeParent.appendChild(this.div);
  }

  // methods show and hide the roght click menu
  showContextMenu(x, y) {
    this.contextMenu.style.left = x + "px"; // place it at the mouse
    this.contextMenu.style.top = y + "px";
    this.contextMenu.style.display = "block"; // starter CSS hides it with display: none
  }

  hideContextMenu() {
    this.contextMenu.style.display = "none";
  }
}
