
/* named function
- re-usable block of code
- may or may not return value
- with or without parameter
- fixed or variable parameter
- named or un-named function aka arrow fn aka anonymous fun
*/

// no-return named fn
function addNumber(a: number, b: number):void { // :void is optional but recommended

    console.log("no return named function",a + b);
}

addNumber(5, 10);
//no return named function 15



// return named function

function addNumbers(a:number, b:number): number{
    return a+b;

}

const results = addNumbers(46,54);

console.log("return function", results);
console.log('direct return',addNumbers(7,8));

//return function 100
//direct return 15
