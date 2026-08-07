//  * part 1 : core modules
const path = require("node:path");
const fsPromises = require("node:fs/promises")
const fs = require('node:fs')
const events = require('node:events')
const {EventEmitter} = events;
const event = new EventEmitter();

// ? 1. Write a function that logs the current file path and directory.
function logPathAndDir() {
    return {__filename, __dirname}
}

 console.log(logPathAndDir())

// ? 2. Write a function that takes a file path and returns its file name.
function showFileName(myPath) {
    console.log(path.basename(myPath));
}

showFileName("/user/files/report.pdf")

// ? 3. Write a function that builds a path from an object
function builtPath({obj}) {
    return path.format(obj);
}

 console.log(builtPath({obj: {dir: "/folder", name: "app", ext: ".js"}}));
// ? 4. Write a function that returns the file extension from a given file path.
function returnFileExt(myPath) {
    return path.extname(myPath)
}

console.log(returnFileExt("/docs/readme.md"));

// ? 5. Write a function that parses a given path and returns its name and ext.
function parsePath(myPath) {
    const {name, ext} = path.parse(myPath)
    return {name, ext}
}

console.log(parsePath(("/home/app/main.js")));
// ? 6. Write a function that checks whether a given path is absolute.
function isURlAbsolute(myPath) {
    return path.isAbsolute(myPath)

}

 console.log(isURlAbsolute("/home/user/file.txt"))

// ? 7. Write a function that joins multiple segments.
function joinSegments(...segments) {
    return path.join(...segments)

}

 console.log(joinSegments("src","components","App.js"))
// ? 8. Write a function that resolves a relative path to an absolute one.
function resolvePath(...paths) {
    return path.resolve(...paths)

}

 console.log(resolvePath("./main.js"))
// ? 9. Write a function that joins two paths.
function joinPaths(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinPaths("/folder1", "folder2/file.txt"));

// ? 10. Write a function that deletes a file asynchronously.

async function deleteFileAsync(path) {
    try {
        await fsPromises.unlink(path)
        console.log("file deleted : " + path)
    } catch (err) {
        console.log(err.message)
    }
}

deleteFileAsync("./files/file.txt")

// ? 11. Write a function that creates a folder synchronously.

function createFile(folderName) {
    try {
        if (!fs.existsSync(folderName)) {
            fs.mkdirSync(folderName)
            console.log("success")
        }
    } catch (err) {
        console.log(err.message)
    }
}

createFile('files3')
// ? 12. Create an event emitter that listens for a "start" event and logs a welcome message.


event.on('start', (data) => {
    console.log(data)
})

event.emit('start',"Welcome event triggered!");
// ? 13. Emit a custom "login" event with a username parameter.(0.5 Grade)
event.on('login', (name) => {
    console.log(`User loggedIn : ${name}`)
})


event.emit('login','Ahmed')
// ? 14. Read a file synchronously and log its contents.
function readFile(fileName) {
    if (!fs.existsSync(fileName)) {
        console.log('no such file')
    }
    console.log(fs.readFileSync(fileName, {encoding: 'utf8'}))
}

 readFile('./files/notes.txt')
// ? 15. Write asynchronously to a file.

function writeFile(fileName, data) {
    fs.writeFile(fileName, data, (err) => {
        if (err) {
            console.log(err.message)
        }
        console.log('file written : ' + fileName);
    })
}

writeFile('./files/async.txt','1. Async Saved!')
//? 16. Check if a directory exists.

console.log(fs.existsSync('./files/notes.txt'))

// ? 17. Write a function that returns the OS platform and CPU architecture.
const os = require('node:os');

function returnOSandARCH() {
    return {
        "OS-Platform": os.platform(),
        "CPU-Architecture": os.arch(),
    }
}

 console.log(returnOSandARCH())

// todo: 18. Use a readable stream to read a file in chunks and log each chunk.
function readStream(path) {
    const stream = fs.createReadStream(path, {encoding: 'utf-8'})
    stream.on('data', (chunk) => {
        console.log(chunk)
    })
    stream.on('end', () => {
        console.log('stream Finished!')
    })
}

readStream('./files/big.txt')
// todo: 19. Use readable and writable streams to copy content from one file to another.
function copyContent(contentPath) {
    const readStream = fs.createReadStream(contentPath, {
        encoding: 'utf-8',
        autoClose: false,
    });
    const writeStream = fs.createWriteStream("./files/dest.txt");

    readStream.on('data', (chunk) => {
        writeStream.write(chunk)
    })
    readStream.on("end", () => {
        console.log("File copied successfully.");
        writeStream.close()
    })

}

 copyContent("./files/source.txt");
// 20. Create a pipeline that reads a file, compresses it, and writes it to another file.
const zlib = require('node:zlib')
const streams = require("node:stream")

function compressFileAndCopy() {

    streams.pipeline(fs.createReadStream('./files/data.txt'), zlib.createGzip(), fs.createWriteStream('./files/data.txt.gz'), (err) => {
        if (err) {
            console.error('An error occurred:', err.message);
        }
        console.log('file copied successfully.');
    });


}
compressFileAndCopy()

