
/* map() function
    - takes an array
    - creates a NEW ARRAY with the result of calling the function on every element of array
    - Returns the NEW ARRAY containing the result
    syntax: array.map((currentValue, index, array) =>{})   // index and array optional
    looks similar to forEach but forEach doesn't return any value array.forEach ((element) => {})

    forEach(): Do something with each item
    map() = Transform each item and igve me a new array
*/

// get square of each number 1,2,3
let numbers:number[] = [1,2,3,4,5]
let newArray = numbers.map((element) =>{ 
    return element*element;

})

console.log("squared numbers", newArray)

// squared numbers [ 1, 4, 9, 16, 25 ]


// Convert names to upperCase
let names = ['Shah','john','david'];

let newName = names.map((nm) =>{
    return nm.toUpperCase();
}
)

console.log("UpperCase Name is", newName);

// UpperCase Name is [ 'SHAH', 'JOHN', 'DAVID' ]
