/**
 * Give me Each value && Perform action on each element
 * 
 * forEach can also gives index
 * Can't use BREAK
 */

let fruits = ['apple','Banana','Mango','Orange'];

fruits.forEach((x) => {
    console.log("normal",x+x)
})

fruits.forEach((y,index) => {
    console.log("with index", y, index*3);
})

/**
normal appleapple
normal BananaBanana
normal MangoMango
normal OrangeOrange



with index apple 0
with index Banana 3
with index Mango 6
with index Orange 9
 */