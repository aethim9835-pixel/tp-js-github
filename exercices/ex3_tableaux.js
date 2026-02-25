let notes = [12, 8, 15, 10, 7];
let somme = notes.reduce((Acc, note) => Acc + note, 0);

let moyenne = somme / notes.length;

let meilleureNote = Math.max(...notes);

let noteAdmin = notes.filter(note => note <= 10).length;

console.log("Resume de notes :");
console.log(`Moyenne: ${moyenne.toFixed(2)}`);
console.log(`Meilleure note: ${meilleureNote}`);
console.log(`Nombre de notes inférieures ou égales sont : ${noteAdmin}`);