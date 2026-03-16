function findSecondLargest (arr){
    let LargNum=arr[0];
    let SecondNum=arr[1];
    for(let i=1;i<arr.length;i++){
     if(arr[i]>LargNum){
        SecondNum=LargNum;
        LargNum=arr[i];
     }
    }
    return SecondNum;
}

arr = [1, 2, 3, 4, 5];
console.log(findSecondLargest(arr));
console.log(findSecondLargestUsingSort(arr));

//Way 2 using sort   
console.log("----------------------------");

function findSecondLargestUsingSort(arr){
    let SortArr = arr.sort();
    return SortArr[SortArr.length-2];
}
