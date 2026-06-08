// 1.  Додати елемент у кінець масиву.
var words = ["road", "game", "duo"];

words.splice(4, 4, "kipilushok");
console.log(words);

// 2. Видалити останній елемент
var noway = words.splice(0, 3);
console.log(noway);

// 3. Додати елемент на початок.
words.splice(0, 0, "chibitichki");
console.log(words);

// 4. Видалити перший елемент.
var noway2 = words.splice(1, 1);
console.log(noway2);

// 5.  Об’єднати два масиви.
var potujno = ["miau", "Richi"];

var pi = words.concat(potujno);
console.log(pi);

// 6. Перетворити масив у рядок

var streng = words.join(" - ")
console.log(streng)