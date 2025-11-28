// 1)  function logPath() {
//     console.log({
//     File: __filename,
//     Dir: __dirname
//   });
// }
// logPath();

// ---------------------------------------------------------------
// 2)   const path = require("path");

// function getFileName(filePath) {
//   return path.basename(filePath);
// }

// console.log(getFileName("/user/files/report.pdf")); 


// ---------------------------------------------------------------


// 3)   function buildPath(obj) {
//   return obj.dir + "/" + obj.name + obj.ext;
// }

// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));


// ------------------------------------------------------

// 4)   function getExt(path) {
//   return path.slice(path.lastIndexOf("."));
// }
// console.log(getExt("/docs/readme.md"));

// ---------------------------------------------------
// 5)   const path = require("path");

// function parsePath(p) {
//   const parsed = path.parse(p);
//   return { Name: parsed.name, Ext: parsed.ext };
// }
// console.log(parsePath("/home/app/main.js"));


// ------------------------------------------------
// 6)   const path = require("path");

// function isAbsolutePath(p) {
//   return path.isAbsolute(p);
// }

// console.log(isAbsolutePath("/home/user/file.txt"));


// ----------------------------------------------------
// 7)   const path = require("path");

// function joinSegments(...parts) {
//   return path.join(...parts);
// }

// console.log(joinSegments("src","components","App.js"));

// -----------------------------------------

// 8)  const path = require("path");

// function resolvePath(p) {
//   return path.resolve(p);
// }
// console.log(resolvePath("./index.js"));


// --------------------------------------------
// 9)   const path = require("path");

// function joinTwo(p1, p2) {
//   return path.join(p1, p2);
// }

// console.log(joinTwo("/folder1", "folder2/file.txt"));

// ---------------------------------------------------

// 10   const fs = require("fs");

// async function deleteFile(p) {
//   fs.unlink(p, () => {
//     console.log(`The ${p.split("/").pop()} is deleted.`);
//   });
// }

// deleteFile("/path/to/file.txt");

// -----------------------------------------------

// 11)   const fs = require("fs");

// function makeFolder(folder) {
//   fs.mkdirSync(folder, { recursive: true });
//   return "Success";
// }

// console.log(makeFolder("./newFolder"));

// --------------------------------------------

// 12)   const EventEmitter = require("events");
// const emitter = new EventEmitter();

// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });

// emitter.emit("start");

// ---------------------------------------------

// 13)   const EventEmitter = require("events");
// const emitter = new EventEmitter();

// emitter.on("login", (user) => {
//   console.log(`User logged in: ${user}`);
// });

// emitter.emit("login", "Ahmed");

// ---------------------------------------------------
// 14)   const fs = require("fs");

// function readFileSyncFunc(path) {
//   const content = fs.readFileSync(path).toString();
//   console.log("the file content =>", content);
// }

// readFileSyncFunc("./notes.txt");


// -------------------------------------------
// 15)   const fs = require("fs");

// function writeAsync(path, content) {
//   fs.writeFile(path, content, (err) => {
//     if (err) console.log(err);
//     else console.log("File saved async");
//   });
// }

// writeAsync("./async.txt", "Async save");

// ---------------------------------------------------
// 16)   const fs = require("fs");

// function dirExists(p) {
//   return fs.existsSync(p);
// }

// console.log(dirExists("./notes.txt"));


// ---------------------------------------------------------

// 17)   const os = require("os");

// function getOSInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getOSInfo());






