// 1. choose the language, once, when the page loads
function chooseLocale() {
  let lang =
    new URLSearchParams(window.location.search).get("lang") || // ?lang=fr in the address bar
    navigator.language; // otherwise the browser's language
  lang = lang.split("-")[0]; // 'fr-FR' → 'fr'
  return ["en", "fr"].includes(lang) ? lang : "en"; // unknown language → English
}

// 2. the dictionaries: key → text, one block per language
const MESSAGES = {
  en: {
    "app-title": "HCI lab",
    "menu-title": "Menu",
    "action-plus": "Increase",
    "action-minus": "Decrease",
    "action-plus-tooltip": "Increase the integer by 1",
    "action-minus-tooltip": "Decrease the integer by 1",
    "text-field-tooltip": "Type a value between $1 and $2, then press Enter",
    "slider-tooltip": "Drag to change the value",
    "activation-label": "Activation",
    "activation-tooltip": "Allow changes to this integer",
    today: "Today : $1",
  },
  fr: {
    "app-title": "TP IHM",
    "menu-title": "Menu",
    "action-plus": "Augmenter",
    "action-minus": "Diminuer",
    "action-plus-tooltip": "Augmenter l’entier de 1",
    "action-minus-tooltip": "Diminuer l’entier de 1",
    "text-field-tooltip":
      "Saisir une valeur entre $1 et $2, puis appuyer sur Entrée",
    "slider-tooltip": "Faire glisser pour changer la valeur",
    "activation-label": "Activation",
    "activation-tooltip": "Autoriser la modification de cet entier",
    today: "Aujourd'hui : $1",
  },
};

// 3. set the language, load the dictionaries, THEN build the app
let superController;

const locale = chooseLocale();          // 'en' or 'fr', decided once
$.i18n({ locale: locale });

$.i18n().load(MESSAGES).done(() => {
  document.title = $.i18n('app-title');
  document.querySelector('#title').textContent = $.i18n('app-title');

  // the Format object: knows how this language writes dates
  let dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
  document.querySelector('#today').textContent = $.i18n('today', dateFormat.format(new Date()));

  superController = new SuperController();
});

// // define the dictionary
// $.i18n().load( {
//     'fr' : {
//       'key' : 'value',
//     },
//     'en': {
//     }
// })

// // set the locale
// $.i18n( {
//     locale: 'en'
//     //locale : navigator.language
// } );

// // let model = new ModelInteger();

// // let controler = new Controler(model);
// let superController = new SuperController();
// // model.addObserver(new PrintConsole());
// // model.plus();
// // model.plus();
// // model.minus();
