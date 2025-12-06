/*============= Assignment 2 =============*/

const path = require("node:path");
const fs = require("fs");
const { EventEmitter } = require("events");
const event = new EventEmitter();

/*============= Question 1 =============*/

// function current_dir_path() {
//   return { File: path.dirname(__filename), Dir: path.basename(__filename) };
// }
// let currentPath = current_dir_path();
// console.log(
//   `Question 1 Result: \nFile : ${currentPath.File} \nDir : ${currentPath.Dir}`
// );

/*============= Question 2 =============*/

// function fileName(myPath) {
//   return path.basename(myPath);
// }
// let currentFileName = fileName(
//   "D:\\Full stack Diploma\\Back-end\\Assignments\\Assinment 2\\Assignment2Task.js"
// );
// console.log(`Question 2 Result: ${currentFileName}`);

/*============= Question 3 =============*/

// function pathFromObject(myPath) {
//   return path.format(myPath);
// }
// let currentPathDetails = {
//   dir: path.dirname(__filename),
//   name: path.basename(__filename),
//   ext: path.extname(__filename),
// };
// let finalPath = pathFromObject(currentPathDetails);
// console.log("Question 3 Result: ", finalPath);

/*============= Question 4 =============*/

// function extOfFile(myPath) {
//   return path.extname(myPath);
// }
// let currentFileExt = extOfFile(
//   "D:\\Full stack Diploma\\Back-end\\Assignments\\Assinment 2\\Assignment2Task.js"
// );
// console.log(`Question 4 Result: ${currentFileExt}`);

/*============= Question 5 =============*/

// function parsePath(myPath) {
//   return path.parse(myPath);
// }
// let currentPathDetails = parsePath(__filename);
// console.log("Question 6 Result: ", currentPathDetails);

/*============= Question 6 =============*/

// function inAbsulutePath(myPath) {
//   return path.isAbsolute(myPath);
// }
// let isAbsulute = inAbsulutePath(
//   "Back-end\\Assignments\\Assinment 2\\Assignment2Task.js"
// );
// console.log("Question 6 Result: ", isAbsulute);

/*============= Question 7 =============*/

// function joinPaths(...paths) {
//   return path.join(...paths);
// }
// let joinedPath = joinPaths(
//   "Back-end",
//   "Assignments",
//   "Assinment 2",
//   "Assignment2Task.js"
// );
// console.log("Question 7 Result: ", joinedPath);

/*============= Question 8 =============*/

// function resolvePath(myPath) {
//   return path.resolve(myPath);
// }
// let resolvedPath = resolvePath("Assignment2Task.js");
// console.log("Question 8 Result: ", resolvedPath);

/*============= Question 9 =============*/

// function joinTwoPaths(path1, path2) {
//   return path.join(path1, path2);
// }
// let myPath = joinTwoPaths(
//   "D:\\Full stack Diploma\\Back-end",
//   "Assignments\\Assinment 2\\Assignment2Task.js"
// );
// console.log("Question 9 Result: ", myPath);

/*============= Question 10 =============*/

// function deleteFileAsync(filePath) {
//   return fs.promises.unlink(filePath);
// }
// let fileToDelete = "deleteFile.txt";
// deleteFileAsync(fileToDelete)
//   .then(() => {
//     console.log("Question 10 Result: File deleted successfully");
//   })
//   .catch((err) => {
//     console.error(err);
//   });

/*============= Question 11 =============*/

// function createFileSync(filePath, content) {
//   fs.writeFileSync(filePath, content);
//   return "Success";
// }
// let msg = createFileSync("newFile.txt", "Hellooooo");
// console.log("Question 11 Result: ", msg);

/*============= Question 12 =============*/

// function WelcomeEvent(msg) {
//   event.on("start", () => {
//     console.log(msg);
//   });
// }
// WelcomeEvent("Question 12 Result: Welcome event triggered!");
// event.emit("start");

/*============= Question 13 =============*/

// function loginEvent(username) {
//   event.on("login", (username) => {
//     console.log(`Question 13 Result: User logged in: ${username}`);
//   });
// }
// loginEvent();
// event.emit("login", "Ahmed");

/*============= Question 14 =============*/

// function readFileSync(filePath) {
//   try {
//     const data = fs.readFileSync(filePath, "utf8");
//     console.log("Question 14 Result: ", data);
//   } catch (err) {
//     console.error(err);
//   }
// }
// readFileSync("./readMe.txt");

/*============= Question 15 =============*/

// function writeFileAsync(filePath, content) {
//   return fs.promises.writeFile(filePath, content);
// }
// writeFileAsync("./async.txt", "Async save")
//   .then(() => {
//     console.log("Question 15 Result: Success");
//   })
//   .catch((err) => {
//     console.error(err);
//   });

/*============= Question 16 =============*/

// function checkDirExists(dirPath) {
//   return fs.existsSync(dirPath);
// }
// let doesDirExist = checkDirExists("./readMe.txt");
// console.log("Question 16 Result: ", doesDirExist);

/*============= Question 17 =============*/

// const os = require("os");
// function getOSDetails() {
//   return { Platform: os.platform(), Arch: os.arch() };
// }
// let osDetails = getOSDetails();
// console.log("Question 17 Result: ", osDetails);

/*=======================================*/
