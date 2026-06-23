// let poem = `Roses are red,
// Violets are blue,
// JavaScript is fun,
// And so are you.`;

// console.log(poem);

// const song = "Bohemian Rhapsody";
// const score = 9.5;
// const highestScore = 10;
// const output = `One of my favorite songs is "${song}". I rated it ${(score / highestScore) * 100
//     }%.`;
// console.log(output);

// let letter = "ABCD";
// console.log(letter.charCodeAt(1));
// const infiniteNumber = 1 / 0;
// console.log(infiniteNumber); // Infinity
// console.log(typeof infiniteNumber); // number

// const notANumber = 'hello world' / 2;
// console.log(notANumber); // NaN

//const userSettings = {
//     theme: 'dark',
//     volume: 0,
//     notifications: false,
// };

// let theme = userSettings.theme ?? 'light';
// console.log(theme); // light

// const min = 5;
// const max = 10;
// const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
// console.log(randomNum);

// console.log(parseFloat("+3.14"));  // 3.14
// console.log(parseInt("-42"));      // -42

// function doSomething() {
//     console.log("Doing something...");
//     return "arun";
// }

// let result = doSomething();
// console.log(result);

// function booWho(bool) {
//     return typeof bool === "boolean";
// }
// boowho(true);

// let name = "abcdefgh";
// console.log(name[-1]);

// let fruits = ["apple", "banana", "orange", "mango", "kiwi"];
// let [first, second, arun] = fruits;

// console.log(first);  // "apple"
// console.log(second); // "banana"
// console.log(arun);   // ["orange", "mango", "kiwi"]

// let numbers = [1, 2, 3, 4, 5];
// let [a, ,b, ...rest] = numbers;
// console.log(a, b, rest);

// const person = {
//     name: "Bob",
//     age: 25,
//     job: "Designer",
//     city: "New York"
// };

// const { job, city, ...remainingProperties } = person;

// // { name: "Bob", age: 25 }
// console.log(remainingProperties);
// console.log(person);

// const user = {
//     username: "coder123",
//     score: 1,
//     isActive: false,
//     nickname: null
// };

// // Object.hasOwn() correctly reports these all exist
// console.log(Object.hasOwn(user, "score"));    // true  (value is 0, but property exists)
// console.log(Object.hasOwn(user, "isActive")); // true  (value is false, but property exists)
// console.log(Object.hasOwn(user, "nickname")); // true  (value is null, but property exists)
// console.log(Object.hasOwn(user, "email"));   // false (property was never added)

// Danger! Using if() directly gives wrong results for falsy values
// if (user.score) {
//     console.log("Has score"); // This will NOT print even though score exists!
// }

// // Safe! Object.hasOwn() gives correct result
// if (Object.hasOwn(user, "score")) {
//     console.log("Has score:", user.score); // Has score: 0
// }

// const person = {
//     name: "Alice",
//     age: 30,
//     addresses: [
//         { type: "home", street: "123 Main St", city: "Anytown" },
//         { type: "work", street: "456 Market St", city: "Workville" }
//     ]
// };

// console.log(person.addresses[2].city); // "Workville"

// const num = 42;
// const numObj = Object(num); // Creates an object wrapper for the number

// console.log(numObj);
// console.log(typeof numObj); // "object"

// const newObj = new Object(undefined);
// console.log(newObj); // {}

// function toObject(value) {
//     if (value === null || value === undefined) {
//         return {};
//     }

//     if (typeof value === "object") {
//         return value;
//     }

//     return Object(value);
// }

// console.log(toObject(null));

// console.log(toObject(true));

// console.log(toObject([1, 2, 3]));


// const user = {
//     name: "John",
//     age: 30,
//     isAdmin: true
// };

// const jsonString = JSON.stringify(user);
// console.log(jsonString);

// const developerObj = {
//     firstName: "Jessica",
//     isAwesome: true,
//     isMusician: true,
//     country: "USA",
// };

// // result: {"firstName":"Jessica","country":"USA"}
// console.log(JSON.stringify(developerObj, ["firstName", "country"]));

// const jsonString = '{"name":"John","age":30,"isAdmin":true}'; //{ name: 'John', age: 30, isAdmin: true }
// const userObject = JSON.parse(jsonString);
// console.log(userObject);


// let person = { name: "Alice", age: 30, city: "New York" };

// let { name: personName, age: personAge, city } = person;

// console.log(personName); // Alice
// console.log(personAge); //  30
// console.log(city);

// const recipe = {
//     name: "Chocolate Cake",
//     ingredients: {
//         flour: "2 cups",
//         sugar: "1 cup"
//     }
// };

// // Extract `flour` from `ingredients`
// const { ingredients: { flour } } = recipe;

// console.log(flour); // "2 cups"
// console.log(recipe);

const user = {
    name: "John",
    profile: {
        email: "john@example.com",
        address: {
            street: "123 Main St",
            city: "Somewhere"
        }
    }
};

console.log(user.profile?.address?.street); // "123 Main St"
console.log(user.profile.phone.number);   // undefined