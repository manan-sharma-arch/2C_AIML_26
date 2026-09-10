function restEx(...args){
    console.log(args);
}
restEx('a','b','c');
function spreadEx(e1,e2,e3){
    console.log(e1,e2,e3);
}

spreadEx(...'abc');
let arr=[10,20,30];
let new_arr=[...arr,40];
console.log(new_arr);

let a=['banana','apple','mango'];
let b=['melon','musk','dragon'];
c=a.concat(b);

