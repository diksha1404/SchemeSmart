const logger = {

info:(message)=>{
console.log("\x1b[36m%s\x1b[0m","INFO:",message);
},

success:(message)=>{
console.log("\x1b[32m%s\x1b[0m","SUCCESS:",message);
},

error:(message)=>{
console.log("\x1b[31m%s\x1b[0m","ERROR:",message);
}

};

module.exports = logger;