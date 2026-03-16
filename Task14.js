arr1=[1,2,3 ,4 ];
arr2=[4,5,6];

function uniqueMerge(arr1,arr2){
    let arr = arr1.concat(arr2);
    return arr.filter((itme,index)=>arr.indexOf(itme)===index);
}

console.log(uniqueMerge(arr1,arr2));

