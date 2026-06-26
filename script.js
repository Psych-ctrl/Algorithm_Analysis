let sentence = prompt("Enter a sentence ending with a period (.)");

let length = 0;
let words = 1;
let vowels = 0;

for (let i = 0; i < sentence.length; i++) {
    let ch = sentence[i];

    length++;

    if (ch === " ") {
        words++;
    }

    if (
        ch === "a", ch === "e", ch === "i",  ch === "o",  ch === "u" ||
        ch === "A",  ch === "E",  ch === "I",  ch === "O",  ch === "U"
    ) {
        vowels++;
    }
}

document.write("<h3>Results</h3>");
document.write("Length: " + length + "<br>");
document.write("Words: " + words + "<br>");
document.write("Vowels: " + vowels);