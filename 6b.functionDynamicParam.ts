// named fn with rest parameters i.e multiple parameters of same type
function addMultiple(...nums: number[]) {
    let sum:number =0;
    
    for (let i=0; i<nums.length;i++)
    {
        sum = sum + nums[i];
        
    }
    console.log("sum of numbers -", sum)     
}

addMultiple(1, 2, 3, 4, 5); // returns 15
addMultiple(10, 20, 30); // returns 60
addMultiple(100, 200); // returns 300




// named function with mulitple parameter and different data types
function multiData(...elements: (number | string)[]):number
{
return elements.length
}

console.log(multiData(3, 'john', 'sham', 5, 6));

// o/p: 5


