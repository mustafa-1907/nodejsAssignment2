// *** Simple CRUD Operations Using HTTP ***
// ? 1. Create an API that adds a new user to your users stored in a JSON file
// ? URL : POST/user
// ! message : 'Email already exists'
// * message : 'User added successfully!'

const http = require('node:http')
const fs = require('node:fs');
let users = fs.readFileSync("./users/users.json", {encoding: 'utf-8'})
const filePath = "./users/users.json";
users = JSON.parse(users);

const server = http.createServer((req, res) => {
    // * POST add new User
    if (req.method === 'POST' && req.url === '/user') {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            body = JSON.parse(body);

            const existingUser = users.some(
                user => user.email === body.email
            );

            if (existingUser) {
                res.writeHead(409, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify({
                    success: false,
                    message: "Email already exists."
                }));
            }

            users.push(body);

            fs.writeFileSync(
                filePath,
                JSON.stringify(users, null, 2)
            );

            res.writeHead(201, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "user added successfully.",
                success: true,
                data: body
            }));
        });
    }



    // * GET all users
    if (req.method === "GET" && req.url === "/user") {

        res.writeHead(201, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify(users));
    }

    // * GET specific user | /user/:id
    if (req.method === "GET" && req.url.startsWith("/user/")) {

        const id = req.url.split("/")[2];

        const user = users.find(user => user.id === Number(id));
        if (!user) {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                success: false,
                message: "User not found"
            }));
        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify({
            success: true,
            data: user
        }));
    }

    // ! DELETE specific user | /user/:id
    if (req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = req.url.split("/")[2];

        const index = users.findIndex(user => user.id === Number(id));

        if (index === -1) {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                success: false,
                message: "User ID not found"
            }));
        }

        const deletedUser = users.splice(index, 1)[0];

        fs.writeFileSync(
            filePath,
            JSON.stringify(users, null, 2)
        );

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify({
            success: true,
            message: "User deleted successfully",
            data: deletedUser
        }));

    }

    //? PATCH update specific user | /user/:id
    if (req.method === "PATCH" && req.url.startsWith("/user/")) {

        const id = req.url.split("/")[2];

        const user = users.find(user => user.id === Number(id));

        if (!user) {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                success: false,
                message: "User ID not found"
            }));
        }

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedData = JSON.parse(body);

            if (updatedData.name !== undefined) {
                user.name = updatedData.name;
            }

            if (updatedData.age !== undefined) {
                user.age = updatedData.age;
            }

            if (updatedData.email !== undefined) {
                user.email = updatedData.email;
            }

            fs.writeFileSync(
                filePath,
                JSON.stringify(users, null, 2)
            );

            res.writeHead(200, {
                "Content-Type": "application/json"
            });


            return res.end(JSON.stringify({
                success: true,
                message: `${Object.keys(updatedData)} updated successfully`,
                data: user
            }));
        });
        return ;

    }

    // Route not found
    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    return res.end(JSON.stringify({
        success: false,
        message: "Route not found"
    }));

});

server.listen(3000, () => {
    console.log("Server started on port 3000");
});