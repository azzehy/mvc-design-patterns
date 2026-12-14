# MVC Design Patterns

A practical implementation of **Model-View-Controller (MVC)** architecture and object-oriented design patterns using JavaScript.

This project is based on the *MVC Lab – Design Patterns* from Polytech Nantes (Info4). It explores the implementation of a constraint-based integer management application while progressively introducing software architecture concepts and design patterns.

## Objectives

- Understand and implement the MVC architectural pattern.
- Implement the Observer pattern for communication between objects.
- Separate application logic, user interface, and control logic.
- Build interactive interfaces using HTML, CSS, and JavaScript.
- Explore synchronization between multiple models.
- Implement reusable and independent UI components.

## Technologies

- **JavaScript (ES6+)**
- HTML5
- CSS3
- jQuery i18n

## Lab Contents

### 1. Model and Observer Pattern
- Implement an `Observable` class.
- Define an `Observer` interface.
- Create a `ModelInteger` class.
- Implement observer notifications when the model changes.
- Build a `PrintConsole` observer to monitor model updates.

### 2. MVC Architecture and GUI
- Separate the application into Model, View, and Controller.
- Build an interactive integer management interface.
- Implement increment and decrement actions.
- Allow direct modification of the integer through an input field.
- Enforce the integer boundaries `[0, 10]`.
- Dynamically activate or deactivate buttons depending on the current value.

### 3. Model Synchronization
- Introduce a second integer model.
- Maintain synchronization between both models.
- Ensure that the sum of both integers always equals `10`.
- Implement a `SuperController` and an `UpdateSynchronize` observer.

### 4. Activation / Deactivation
- Introduce a `ModelActivation` class.
- Add checkboxes to control model activation.
- Enable or disable associated GUI widgets.
- Explore the Mediator pattern to centralize view updates.

### 5. GUI Extensions
- Add menus for incrementing and decrementing models.
- Implement sliders to modify integer values.
- Add contextual menus using right-click interactions.
- Include tooltips for user actions.

### 6. Internationalization (i18n)
- Identify and localize application strings.
- Create JSON translation dictionaries.
- Integrate jQuery i18n.
- Support French and English.
- Display the current date using a formatting object.
s
## Concepts Learned

| Concept | Purpose |
|---|---|
| MVC | Separation of application responsibilities |
| Observer | Automatic notification of model changes |
| Mediator | Centralized communication and coordination |
| Model Synchronization | Maintaining consistency between models |


