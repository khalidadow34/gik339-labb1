console.log(sport3);

console.log();

{
    let sport1 = "fotboll";
    console.log(sport1);
}

{
    const sport2 = "basket";
    console.log(sport2);
}

{
    var sport3 = "tennis";
    console.log(sport3);
}


/*
Reflektion uppgift 2

Skillnaden mellan var, let och const i block: const och let är block scoped, betyder att det stannar inom kodblocket medans var kan användas utanför.

Vad som händer före, i och efter blocket: före blocken gav sport 1 o 2 röda fel för dom finns ba i sina egna kodblock, men sport 3 sa undefined pågrund av att variabeln inte hade fått ett värde en fast än att den fanns. det kallas hoisting och i blocken funka alla 3 men efter blocken gav sport 1 o 2 rött medans sport 3 funkade.
*/



const spela = (fotboll) => {
    return "Sporten är " + fotboll;
}

console.log(spela("fotboll"));


const add = (num1, num2) => {
    console.log(num1 == 0);
console.log(num2 === '0');
console.log(num2 === 0);
console.log(num1 == NaN);
console.log(num1 ? "truthy" : "falsy" )

 if (typeof num1 === "number" && typeof num2 === "number") {
    return num1 + num2;
} else {
    console.log("Något av parametrarna är fel");
}

    
}



/*
Reflektion uppgift 3

Om jag hade använt let istället: skulle jag kunna ändra värdet på add längst nere, nu kan jag ej eftersom const kan inte ändras

Samma funktion som funktionsdeklaration: function add(num1, num2) {
    return num1 + num2;
}

Vad return betyder: returnerar ett värde från funktionen, i detta fall returnerar den ett tal med värdena num1 och num2.
*/




/*
Reflektion uppgift 4

Vad en ternary operator är och hur den skiljer sig från if: en är en kortare version av if och den kan bara ha sant eller falskt, if kan ha flera.

Skillnaden mellan == och ===: skillnaden är att == kollar bara värdet medans === kollar både värde och även datatyp.

Hur min if-sats stoppar null: min if fasts kollar om num 1 och num 2 är undefined eller null och om dom är det så hamnar dom i else som säger att ett av parametrarna är fel.
*/


const num1 = 0;
let arg1;
let sum = false;

console.log("Test 1:", add(sum, 1));

console.log("Test 2:", add("0", 3));

console.log("Test 3:", add(3, "num1"));

console.log("Test 4:", add(-5, num1));

console.log("Test 5:", add(arg1, 7));

//test6
console.log (add())

console.log(num1)
console.log(sum)

/*
Reflektion uppgift 5

Skillnaden mellan parameter, variabel och argument: parameter är det som står i parentesen i funktionsdeklarationen, variabel är det som deklareras med var, let eller const och argument är det som skickas in i funktionen när den anropas.

Vad num1 blir allra sist och varför:  den blir 0 eftersom parametern num1 inne i funktionen är separat från den globala variabeln num1. Därför ändras inte den globala variabeln.

jämförelser i test 4:
Test 4 skickar in -5 och num1 som är 0. Det innebär att parametern num1 får värdet -5 och num2 får värdet 0.

num1 == 0 blir false eftersom -5 inte är lika med 0.
num2 === '0' blir false eftersom num2 är talet 0 och inte texten "0".
num2 === 0 blir true eftersom num2 är talet 0.
num1 == NaN blir false eftersom NaN aldrig är lika med något.
num1 ? "truthy" : "falsy" ger truthy eftersom -5 räknas som ett truthy-värde.

Båda parametrarna är number, så funktionen går in i if-satsen och returnerar -5 + 0 = -5.
Varför de andra testerna gav undefined: test 1 hade false (boolean), test 2 hade "0" (string), test 3 hade "num1" (string), test 5 hade undefined och test 6 saknade båda argumenten. De gick därför in i else-satsen, som inte returnerar något värde.
*/