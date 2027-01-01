// do-while loop; execute the block at least once, then keep looping until the condition is false
let Count = 5;
do {
    console.log(`Count: ${Count}`);
    Count--;
} while (Count > 0);   // the condition is checked after the block is executed, so the block will always run at least once
                       // first do block then check while condition, if true then do block again, if false then exit loop
{
    console.log("Count is now 0, exiting loop");
}

/**
Count: 5
Count: 4
Count: 3
Count: 2
Count: 1
Count is now 0, exiting loop
 */