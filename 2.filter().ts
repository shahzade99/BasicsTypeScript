/* filter()
    - Filter goes through an array, check each element 
     against a condition and return a NEW array containing 
     only elements that satisfy that condition
    -creates a NEW ARRAY that passes/satify the function
    - takes function as parameter OR can be take arrow funtion too
    - returns either same or reduced length
*/

let numbers1:number[] = [1,2,3,4,5,6]



// method1
let evenValue = numbers1.filter(function(value)
{
    if (value%2==0)
    {
        return value
    }
})

console.log("even number function ", evenValue)



//method2
let evValue = numbers1.filter((x) => {
    //return x%2==0;
    if(x%2==0)
    {
        return x;
    }
})
console.log('arrowfn even',evValue)

/**
even number function  [ 2, 4, 6 ]
arrowfn even [ 2, 4, 6 ]
 */