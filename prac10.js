// for loop that prints "Hello, World!" 10 times but skips the iteration when the count is equal to 3

for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log("Hello, World", i);
}