// function overloading

// 1. fuction signature
function overloadedSum(nums:number):any
function overloadedSum(nums:string): any

// 2. Implementation
function overloadedSum(nums:(number | string)):any
{
    if (typeof nums ==="number")
    {
        console.log("Passed value  is number ", nums)
    }else if (typeof nums === "string")
    {
        console.log("Passed value is string ", nums)
    }else{
        console.log ("something else")
    }
}


// 3. Invoking
overloadedSum(3);
overloadedSum('sam')
overloadedSum('abc123')

/*
Passed value  is number  3
Passed value is string  sam
Passed value is string  abc123
*/