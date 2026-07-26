//--------------------------1--------------------------//
let path = require ('node:path');
console.log({file:__filename,Dir:__dirname,});
//--------------------------2--------------------------//
console.log(path.basename(__filename));
//--------------------------3--------------------------//
let pathInfo ={ dir:"/folder", name:"app", ext:".js"}
console.log(path.format(pathInfo));
//--------------------------4--------------------------//
console.log(path.extname(__filename))
//--------------------------5--------------------------//
function pathName(filePath) {
    const parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}
console.log(pathName('/home/app/main.js'));
//--------------------------6--------------------------//
function check(filePath) {
    return path.isAbsolute(filePath);
}
console.log(check('/home/user/file.txt')); 
//--------------------------7--------------------------//
function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));
//--------------------------8--------------------------//
function resolveToAbsolute(relativePath) {
    return path.resolve(relativePath);
}
console.log(resolveToAbsolute('./index.js'));
//--------------------------9--------------------------//
function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths('/folder1', 'folder2/file.txt'));
//--------------------------10--------------------------//
const fileName = path.resolve("./file.txt") 
const fs = require ("node:fs");
fs.unlink(fileName,(error)=>{
    if (error){
        console.log("error");
        
    }
});
console.log("The file.txt is deleted.");
//--------------------------11--------------------------//
const destPath =path.resolve ('./folder');
    try {
        const exist=fs.existsSync(destPath)
        console.log({exist});
        if (!exist)
            fs.mkdirSync(destPath,{ recursive: true })
        console.log("Success");
    } catch (error) {
        console.log("error:",error);
    }
//--------------------------12--------------------------//
const {EventEmitter} = require ('node:events')
const event = new EventEmitter();
event.on('start', () => {
    console.log('Welcome event triggered!');
});
event.emit('start');
//--------------------------13--------------------------//
const user = new EventEmitter();
user.on('login', (data) => {
    console.log("User logged in",data);
});
user.emit('login',"Ahmed");
//--------------------------14--------------------------//
const filePath = path.resolve("./notes.txt")
fs.readFile(filePath,"utf-8",(error,data)=>{
    if (error)
    console.log(`Error :: ${error}`);
    console.log(data);
})
//--------------------------15--------------------------//
fs.writeFile("./async.txt","Async save" ,(error) => {
    if (error) {
    console.error('Failed to write file:', error);
    return;
}
console.log('File written successfully!');
}); 
//--------------------------16--------------------------//
try {
const exist = fs.existsSync(filePath)
console.log({exist});}
catch (error){console.log(error);
}
//--------------------------17--------------------------//
const os = require('os');
function getOSDetails() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getOSDetails());
//--------------------------18--------------------------//
const Source = path.resolve("./big.txt");
const readStream = fs.createReadStream(Source,{encoding:"utf-8"});
readStream.on("data",(chunk) => {
    console.log({ chunk });
    readStream.read(chunk)
})
//--------------------------19--------------------------//
const source = path.resolve("./source.txt");
const dest = path.resolve('./dest.txt');
const readstream = fs.createReadStream(source,{encoding:"utf-8"});
const writeStream = fs.createWriteStream(dest);
readstream.pipe(writeStream);
writeStream.on("end",() => {
    console.log("file copied using stream");
})
//--------------------------20--------------------------//
const {createGzip} = require ("node:zlib")
const destZIP = path.resolve("./dest.txt.gz")
const zip = createGzip()
const writeZIPStream = fs.createWriteStream(destZIP)
readStream.pipe(zip).pipe(writeZIPStream)
//---------CRUD Operation--------//
const http = require("node:http");
let port = 3000;
function listen(port) {
httpServer.listen(port, '127.0.0.1', 511, () => {
console.log(`Server is running on port ${port}`);
})
}
const httpServer = http.createServer((req, res) => {
const { url, method } = req;
console.log({ url,method });
function getBody(req, callback) {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk;
    });
    req.on("end", () => {
        try {
            const data = JSON.parse(body);
            callback(data);
        } catch (error) {
            callback(null);
        }
    });
}
if (url == "/user" && method == "POST") {
    getBody(req, (input) => {
        if (!input) {
            res.end("Invalid JSON");
            return;
        }
        const { name, age, email } = input;
        fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
            const users = JSON.parse(data);
            const match = users.find(user => user.email == email);
            if (match) {
                res.end("Email already exists.");
                return;
            }
            const newUser = {
                id: users.length + 1,
                name,
                age,
                email
            };
            users.push(newUser);
            fs.writeFileSync(
                path.resolve("./users.json"),
                JSON.stringify(users, null, 4)
            );
            res.end("User added successfully.");
        });
    });
}
if (url.startsWith("/user/") && method == "PATCH") {
    getBody(req, (updateData) => {
        if (!updateData) {
            res.end("Invalid JSON");
            return;
        }
        const id = Number(url.split("/")[2]);
        fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
            const users = JSON.parse(data);
            const user = users.find(user => user.id == id);
            if (!user) {
                res.end("User not found.");
                return;
            }
            if (updateData.name)
                user.name = updateData.name;
            if (updateData.age)
                user.age = updateData.age;
            if (updateData.email)
                user.email = updateData.email;
            fs.writeFileSync(
                path.resolve("./users.json"),
                JSON.stringify(users, null, 4)
            );
            res.end("User updated successfully.");
        });
    });
}
if (url.startsWith("/user/")  && method == "DELETE") {
    const id = Number(url.split("/")[2]);
    fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
        const users = JSON.parse(data);
        const input = users.findIndex(user => user.id == id);
        if (input == - 1) {
            res.end(JSON.stringify({
                message: "User ID not found."
            }));
            return;
        }
        users.splice(input);
        fs.writeFileSync(
            path.resolve("./users.json"),
            JSON.stringify(users)
        );
        res.end(JSON.stringify({
            message: "User deleted successfully."
        }));}
    )
    };
if (url == "/user" && method == "GET") {
    fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
        res.end(data);
    });
}
if (url.startsWith("/user/") && method == "GET") {
    const id = Number(url.split("/")[2]);
    fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
        const users = JSON.parse(data);
        const user = users.find(user => user.id == id);
        if (!user) {
            res.end(JSON.stringify({
                message: "User not found."
            }));
            return;
        }
        res.end(JSON.stringify(user));
    });
}
})
listen(port);