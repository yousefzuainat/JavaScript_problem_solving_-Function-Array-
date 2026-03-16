function pairSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    let complement = target - arr[i];
    if (arr.includes(complement) && arr.indexOf(complement) !== i) {
      return [arr[i], complement];
    }
  }
}

console.log(pairSum([2, 7, 11, 15], 9));
