function mergeSort(arr) {
  
  if (arr.length <= 1) {
    return arr
  }

  const mid = Math.floor(arr.length / 2)

  const arr1 = arr.slice(0, mid)
  const arr2 = arr.slice(mid)

  const left = mergeSort(arr1)
  const right = mergeSort(arr2)

  return merge(left , right)
}

function merge(a, b) {
  const sorted = []

  while (a.length > 0 && b.length > 0) {

    const firstAEle = a.shift()
    const firstbEle = b.shift()

    if (firstAEle < firstbEle) {
      sorted.push(firstAEle)
      b.unshift(firstbEle)
    } else {
      sorted.push(firstbEle)
      a.unshift(firstAEle)
    }
  }

  sorted.push(...a)
  sorted.push(...b)

  return sorted
}
console.log(mergeSort([2, 3, 4, 5, 1]));
