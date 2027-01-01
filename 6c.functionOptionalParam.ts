// named function with optional parameter
function optionalData(id:number, name:string, email?:string):void
{
    console.log(`${id} and ${name}`);
    if(email!==undefined)
    {
        console.log("email is", email);
    }
}

optionalData(1,'shahzad','abc@gmail.com')
optionalData(2,'moh');

/**
1 and shahzad
email is abc@gmail.com
2 and moh
 */