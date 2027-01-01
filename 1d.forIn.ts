/**
 * forIN === Give Me Each KEY
 * good for key...value i.e. working with object property names
 * 
 */

let emp = {name:'shah',role:'SDET',city:'Aust'};
for(let e in emp)
{
    console.log('Key is' ,e);
}

/**
Key is name
Key is role
Key is city 
 */


// if you want value for each key
let empp:Record<string,string> = {name:'shah',role:'SDET',city:'Aust'};
for (let key in empp)
{
    console.log(empp[key])
}

/**
first round, key=name will be fed to empp[name]  => Shah
second round, key=role will be fed to empp[role] => SDET
third round, key=city will be fed to empp[city] => Aust

so, output will be
Shah
SDET
Aust
 */
