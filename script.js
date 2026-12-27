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