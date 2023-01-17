function randomOneValue(values) {
    let randomNumber = Math.floor(Math.random() * (values.length - 1));
    return values[randomNumber];
}

module.exports = {randomOneValue}
