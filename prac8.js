let count = 0;
while (count < 10) {
    if (count === 5) {
        break;
    }
    console.log("Hello, World!");
    count++;
}
console.log("Loop exited at count:", count);