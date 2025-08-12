function pizzaOven(tipoCorteza, tipoSalsa, tipoQueso, agregadosAdicionales) {
    let pizza = {
        corteza: tipoCorteza,
        salsa: tipoSalsa,
        queso: tipoQueso,
        agregados: agregadosAdicionales,
    };
    return pizza;
}

let p1 = pizzaOven("estilo Chicago", "tradicional", ["mozzarella"], ["pepperoni", "salchicha"]);
console.log(p1);

let p2 = pizzaOven("lanzada a mano", "marinara", ["mozzarella", "feta"], ["champiñones", "aceitunas", "cebollas"]);
console.log(p2);

let p3 = pizzaOven("Tradicional", "Salsa BBQ", ["mozzarella", "cheddar"], ["pepperoni", "aceitunas", "champiñon"]);
console.log(p3);

let p4 = pizzaOven("Tradicional", "Extra Salsa De Tomate", ["cheddar", "parmesano"], ["cebolla", "jamón", "aceitunas", "orégano"]);
console.log(p4);