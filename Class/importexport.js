const add = require('./math')
const fs = require('fs');

import {add} from './math.js';
console.log(add(2,3))
console.log(sub(5,3))

fs.readFile('a.txt', 'utf-8', function(error, data) 
    if (error) {
        console.log(error);
    } else {
        console.log(data);
    }
)