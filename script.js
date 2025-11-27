//1.


for ( let index = 0; index < 15; index++ ) {
    if (index > 5) {
        console.log(index + " მეტია 5-ზე");
        
    } else {
        console.log(index);

    }
}

//2.

let numbers = [3, 6, 9, 12, 15];

for (let index = 0; index < numbers.length; index++) {
    if ( numbers[index] % 2 === 0) {
        console.log(numbers[index]);
    }
}


//3.

let text = "javascript";

for (let index = 0; index < text.length; index++ ) {
    if (text[index] === "a") {
        console.log(text[index] + "ეს არის ასო a");
        
    } else {
        console.log(text[index]);
        
    }
} 

//4. 

let colors = ["red", "green", "blue", "yellow"]

for ( index = 0; index < colors.length; index++ ) {
    if ( colors[index].length > 5) {
        console.log(words[index]);
        
    }
}

//5.

for ( let index = 0; index < 50; index++ ){
    if (index % 7 === 0) {
        console.log(index + "გაყოფადია 7-ზე");
        
    }
}

//6. 

let numberss = [4, 8, 12, 16, 20];

for ( let index = 0; index < numberss.length; index++ ) {
    console.log(numberss[index] * 2);
    
}

//7.

let word = "javascript";

for ( let index = 0; index < word.length; index++ ) {
    if ( word[index] === "j") {
        console.log(word[index] + "ეს არის ასო j");
        break;
        
    }
    console.log(word[index]);
    
}

//8.

let numbersss = [5, 10, 15, 20, 25];

for ( let index = 0; index < numbersss.length; index++ ) {
    if ( numbersss[index] % 5 === 0) {
        console.log(numbersss[index]);
        
    }
}

//9. 

let sentence = "hello world";

for ( let index = 0; index < sentence.length; index++ ) {
    if ( sentence[index] !== "o" ) {
        console.log(sentence[index]);
        
    }
}

//10.

let numberssss = [1, 2, 3, 4, 5, 6];
let sum = 0;

for ( let index = 0; index < numberssss.length; index++ ) {
    if ( numberssss[index] % 2 === 0) {
        sum = sum + numberssss[index];
        
    }
    
}
console.log(sum);


//11.

for ( let index = 0; index <= 10; index++ ) {
    console.log("10 * " + index + " = " + 10 * index);
    
}

//12. 

let numbersssss = [ 2, 7, 4, 9, 5];

for( let index = 0; index < numbersssss.length; index++ ) {
    if ( numbersssss[index] > 4) {
        console.log(numbersssss[index] * 3);
        
    }
}

//13.

for ( let index = 0; index < 30; index++ ) {
    if ( index > 10 ) {
        console.log(index + "რიცხვი არის 10-ზე მეტი ");
        
    } else {
        console.log(index);
        
    }
}

//14.

let wordd = "frontend";

for ( let index = 0; index < wordd.length; index++ ) {
    if ( wordd[index] === "e") {
        console.log(wordd[index] + "ნაპოვნია e");
        
    }
}

//15. 

let numberssssss = [ 100, 200, 300, 400, 500];

for ( let index = 0; index < numberssssss.length; index++ ) {
    if ( numberssssss[index] < 250 ) {
        console.log(numberssssss[index]);
        
    }
}