const fs = require("node:fs")
const path = require("node:path")
const http = require("node:http");
let port = 3001;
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
