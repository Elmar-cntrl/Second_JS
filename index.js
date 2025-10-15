
// task 1

let styles = [
    { color: "#ff0000" },
    { "font-size": "250px" },
];

function writeStyledText(styles, text) {
    let styleString = '';

    for (let styleObject of styles) {
        for (let key in styleObject) {
            styleString += `${key}: ${styleObject[key]}; `;
        }
    }

    document.write(`<p style="${styleString}">${text}</p>`);
}


//writeStyledText(styles, "Hello world");



// task 2.1

function task2_1(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (!isNaN(Number(char))) {
            result += "_";
        } else if (char === char.toUpperCase()) {
            result += char.toLowerCase();
        } else {
            result += char.toUpperCase();
        }
    }

    return result;
}

//alert(task2_1("QQww123"));
console.log(task2_1("QQww123"));


// task 2.2

function task2_2(phrase) {
    let result = '';
    let flag = false;

    for (let i = 0; i < phrase.length; i++) {
        if (phrase[i] === '-') {
            flag = true;
        } else if (flag) {
            result += phrase[i].toUpperCase();
            flag = false;
        } else {
            result += phrase[i];
        }
    }
    return result;
}

//console.log(task2_2("font-size"));



// task 2.3

function task2_3(phrase) {
    let result = phrase[0].toUpperCase();
    for (let i = 0; i < phrase.length; i++) {
        if (phrase[i] === " ") {
            result += phrase[i+1].toUpperCase();
        }
    }
    return result;

}

// console.log(task2_3("man woman man"));



// task 2.4

function Task2_4(url) {
    let protocol = url.split("://")[0];
    let rest = url.split("://")[1];
    let [domain, ...pathParts] = rest.split("/");
    let path = "/" + pathParts.join("/");

    console.log(`протокол: ${protocol}\nдомен: ${domain}\nпуть: ${path}`);
}

//Task2_4("https://itstep.org/ua/about");
