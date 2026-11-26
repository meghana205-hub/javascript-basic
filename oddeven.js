let a = [11, 12, 13, 14, 19, 99, 88, 76, 67, 56];

for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 == 0)
        console.log(a[i] + " Even");
    else
        console.log(a[i] + " Odd");
}