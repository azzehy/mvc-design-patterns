


// define the dictionary
$.i18n().load( {
    'fr' : {
      'key' : 'value',
    },
    'en': {
    }
})

// set the locale
$.i18n( {
    locale: 'en'
    //locale : navigator.language
} );



let model = new ModelInteger();

let controler = new Controler(model);
model.addObserver(new PrintConsole());
model.plus();
model.plus();
model.minus();

