// Helper library for sort function of ascending and descending
function sort(array, options) {
    if (options.toLowerCase() === 'ascending') {
        array.sort(function (a, b) { return a - b });
    } else if (options.toLowerCase() === 'descending') {
        array.sort(function (a, b) { return b - a });
    } else {
        throw Error('Array sort options are : ascending and descending only')
    }
    return array;
}

function getValueFromSort(array, options) {
    return sort(array, options)[0];
}

module.exports = {sort, getValueFromSort}

