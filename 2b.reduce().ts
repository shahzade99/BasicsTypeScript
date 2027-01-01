/**
 * reduce() takes array as input and yield single output/result
 * it returns data
 */


let num1 = [1,2,4,5,6,7];

let newNum = num1.reduce((sum,element) => {
    return sum+element;
},0); // sum=0 at the beginning

console.log("reduce method", newNum);


/***
        Iteration   sum     element     sum+element
        1           0       1               1
        2           1       2               3
        3           3       4               7
        4           7       5               12      
        5           12      6               18
        6           18      7               25
 */