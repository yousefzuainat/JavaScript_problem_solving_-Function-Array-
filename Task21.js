function sortByLength(arr){
   let arr1= arr.sort((a,b)=>a.length-b.length); //smail - big = negative يعني الصغير اولا
    return arr1;
}

arr = ["alex","mohammad","ali","sara","Yousef | Zuaianat","bra"];
console.log(sortByLength(arr));