function findShortestWord(arr){
    arr.sort();
return arr.reduce((shortest, current) => {
        return current.length < shortest.length /* true Or false */ ? current : shortest;
    }, arr[0]);}

arr = ["alex","mohammad","ali","sara","Yousef | Zuaianat","bra"];
console.log(findShortestWord(arr));