// named function with default parameter
function defaultData(price:number, rate:number = 0.5):void
{
   let discount = price*rate;
   console.log("disocunted price", discount)
}

defaultData(500);

// disocunted price 250