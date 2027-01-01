/**
 * 
 * forOF === Give Me Each Value and I'll decide what to do
 * you can use BREAK
 * 
 * Give me each fruit
 * doesn't care about order of the element, only the each element matters
 */

let fruit = ['apple','Banana','Mango','Orange'];

for (let x of fruit)
{
    console.log(x)
}


for (let z of fruit)
{
    if (z==='Mango')
    {
        break;
    }
    console.log('with break',z)
}

/**
apple
Banana
Mango
Orange



with break apple
with break Banana
 */