const franc = require('franc'); 
const langs = require('langs') ;

const langcode = franc('Abunnan yana aiki kuwa');
const language = langs.where('3',langcode);
console.log(language);