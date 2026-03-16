arr = [1, 2, 3, 4, 5 , 7 , 9];

function removeEverySecond(arr){
    return arr.filter((item, index) => index % 2 === 0);//حسب index 
}

console.log(removeEverySecond(arr));