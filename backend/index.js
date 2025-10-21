const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const multer = require("multer");
const xlsx = require("xlsx");
const fetch = require("node-fetch");

const app = express();

const excelUpload = multer({ storage: multer.memoryStorage() });

// Cấu hình lưu media file
const mediaStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, file.originalname),
});

// Lọc loại file: chỉ cho ảnh và video
const mediaFileFilter = (req, file, cb) => {
    if (
        file.mimetype.startsWith("image/") ||
        file.mimetype.startsWith("video/")
    ) {
        cb(null, true);
    } else {
        cb(new Error("Chỉ chấp nhận ảnh hoặc video"), false);
    }
};

const mediaUpload = multer({
    storage: mediaStorage,
    fileFilter: mediaFileFilter
});

app.use(cors());

app.use("/uploads", express.static("uploads"));

app.post("/api/upload-media", mediaUpload.array("files", 20), (req, res) => {
    res.json({
        message: "Upload thành công!",
        files: req.files,
    });
});

app.post("/api/upload", excelUpload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded!" });

    try {
        const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
        const individualStartSheet = workbook.SheetNames[0];
        const commonStartSheet = workbook.SheetNames[1];
        const obstacleSheet = workbook.SheetNames[2];
        const accelerationSheet = workbook.SheetNames[3];
        const finishSheet = workbook.SheetNames[4];
        const extraSheet = workbook.SheetNames[5];
        const individualStartQuestions = xlsx.utils.sheet_to_json(workbook.Sheets[individualStartSheet]);
        const commonStartQuestions = xlsx.utils.sheet_to_json(workbook.Sheets[commonStartSheet]);
        const obstacleQuestions = xlsx.utils.sheet_to_json(workbook.Sheets[obstacleSheet]);
        obstacleQuestions.forEach((i) => {
            i.isSelecting = false;
            i.isSelected = false;
            i.isRight = false;
        });
        const accelerationQuestions = xlsx.utils.sheet_to_json(workbook.Sheets[accelerationSheet]);
        const finishQuestions = xlsx.utils.sheet_to_json(workbook.Sheets[finishSheet]);
        const extraQuestions = xlsx.utils.sheet_to_json(workbook.Sheets[extraSheet]);
        res.json({
            individualStartQuestions: individualStartQuestions,
            commonStartQuestions: commonStartQuestions,
            obstacleQuestions: obstacleQuestions,
            accelerationQuestions: accelerationQuestions,
            finishQuestions: finishQuestions,
            extraQuestions: extraQuestions,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error processing file!" });
    }
});

app.get("/api/proxy", async (req, res) => {
    try {
        const targetUrl = decodeURIComponent(req.query.url);
        if (!targetUrl) {
            return res.status(400).send("Missing url parameter");
        }

        // Dùng fetch gốc của Node.js
        const response = await fetch(targetUrl);

        if (!response.ok) {
            return res.status(response.status).send(`Fetch failed: ${response.statusText}`);
        }

        // Lấy Content-Type thật
        const contentType = response.headers.get("content-type") || "application/octet-stream";
        res.setHeader("Content-Type", contentType);
        res.setHeader("Access-Control-Allow-Origin", "*");

        // Stream dữ liệu trực tiếp về frontend
        const arrayBuffer = await response.arrayBuffer();
        res.send(Buffer.from(arrayBuffer));
    } catch (error) {
        console.error("Proxy error:", error);
        res.status(500).send("Internal proxy error");
    }
});

const server = createServer(app);

const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] },
    transports: ["websocket"],
});

const users = new Map();

// Middleware check password trước khi connect
io.use((socket, next) => {
    const { username, password } = socket.handshake.auth;

    if (username !== "host" || ((username === "host" || username === "mc") && password === "1118")) {
        return next();
    }

    return next(new Error("Invalid credentials"));
});

let isAllowAnswer = false;
let startAnswerTime = BigInt(0);
let answerIndex = 1;
let currentRound = 1;
let timeInterval = null;

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("join", (username, currentUserIndex) => {
        if (username !== "host" && username !== "viewer" && username !== "mc") {
            let user = Array.from(users.values()).find((user) => user.userIndex === currentUserIndex);
            console.log(user);
            console.log(users);
            if (user){
                if (user.status === 0){
                    let newUser = {...user};
                    newUser.status = 1;
                    newUser.username = username;
                    users.set(socket.id, newUser);
                    users.delete(user.id);
                } else {
                    socket.disconnect(true);
                }

            } else {
                let avatar = username + ".png";
                users.set(socket.id, {
                    id: socket.id,
                    username: username,
                    userIndex: currentUserIndex,
                    score: 0,
                    isSelected: false,
                    answer: "",
                    answerTime: 0,
                    answerIndex: 0,
                    isAnswering: false,
                    isRight: false,
                    avatar: avatar,
                    status: 1
                });
            }

            io.emit("reconnect_successfully", currentRound);
        }
        io.emit("update_users", Array.from(users.values()));

    });

    socket.on("get_users", () => {
        console.log(`User connected: ${socket.id}`);
        console.log(Array.from(users.values()));
        io.emit("update_users", Array.from(users.values()));
    })

    socket.on("disconnect", () => {
        if (users.has(socket.id)) {
            users.get(socket.id).status = 0;
        }
        io.emit("update_users", Array.from(users.values()));
        console.log(`User disconnected: ${socket.id}`);
    });

    socket.on("start_count", (data) => {
        let x = data;
        io.emit("count", x);
        startAnswerTime = process.hrtime.bigint();
        timeInterval = setInterval(() => {
            x--;
            io.emit("count", x);
            if (x <= 0) {
                isAllowAnswer = false;
                clearInterval(timeInterval);
            }
        }, 1000);
    });

    socket.on("round", (data) => {
        currentRound = data;
        io.emit("round", data);
    });

    socket.on("start::individual::turn", (currentId) => {
        console.log(users);
        console.log(currentId);
        for (const [id, user] of users) {
            user.isAnswering = id === currentId;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("start::individual::turn");
    })

    socket.on("start::individual::true", () => {
        for (const [id, user] of users) {
            if (user.isAnswering){
                user.score = user.score + 10;
            }
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("start::individual::true");
    });

    socket.on("start::individual::false", () => {
        io.emit("start::individual::false");
    });

    socket.on("start::individual::finish", () => {
        for (const [id, user] of users) {
            user.isAnswering = false;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("start::individual::finish");
    });

    socket.on("start::question", (question) => {
        // isAllowAnswer = true;
        if (timeInterval){
            io.emit("count", 0);
            clearInterval(timeInterval);
        }
        io.emit("start::question", question);
    });

    socket.on("start::show_answer", (answer) => {
        io.emit("start::show_answer", answer);
    })

    socket.on("start::common::start", () => {
        isAllowAnswer = false;
        io.emit("start::common::start");
    });

    socket.on("start::common::answer", (currentId) => {
        if (isAllowAnswer){
            isAllowAnswer = false;
            for (const [id, user] of users) {
                user.isAnswering = id === currentId;
            }
            io.emit("update_users", Array.from(users.values()));
            io.emit("start::common::answer");
        }
    });

    socket.on("start::common::true", () => {
        for (const [id, user] of users) {
            if (user.isAnswering){
                user.score = user.score + 10;
            }
            user.isAnswering = false;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("start::common::true");
    });

    socket.on("start::common::false", () => {
        for (const [id, user] of users) {
            if (user.isAnswering && user.score >= 5){
                user.score = user.score - 5;
            }
            user.isAnswering = false;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("start::common::false");
    });

    socket.on("start::common::reset", () => {
        for (const [id, user] of users) {
            user.isAnswering = false;
        }
        isAllowAnswer = true;
        io.emit("update_users", Array.from(users.values()));
    })

    socket.on("start::common::finish", () => {
        for (const [id, user] of users) {
            user.isAnswering = false;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("start::common::finish");
    });

    socket.on("obstacle::start", (obstacle_question) => {
        io.emit("obstacle::start", obstacle_question);
    });

    socket.on("obstacle::question", (questions) => {
        for (const [id, user] of users) {
            user.answer = "";
            user.answerTime = 0;
        }
        io.emit("obstacle::question", questions);
    });

    socket.on("obstacle::answer_time", () => {
        isAllowAnswer = true;
        io.emit("obstacle::answer_time");
    });

    socket.on("obstacle::answer", (answer) => {
        let answerTime = Number(process.hrtime.bigint() - startAnswerTime) / 1e9;
        if (isAllowAnswer){
            users.get(socket.id).answerTime = answerTime.toFixed(3);
            users.get(socket.id).answer = answer.toUpperCase();
            io.emit("update_users", Array.from(users.values()));
        }
    });

    socket.on("obstacle::play_audio", () => {
        io.emit("obstacle::play_audio");
    })

    socket.on("obstacle::show_answers", () => {
        for (const [id, user] of users) {
            user.isRight = true;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("obstacle::show_answers");
    });

    socket.on("obstacle::check_answer", (checked_users, obstacle_questions) => {
        let rightUsers = 0;

        checked_users.forEach((user) => {
            if (user.isRight){
                users.get(user.id).score = users.get(user.id).score + (obstacle_questions?.[4]?.isSelecting ? 20 : 10);
                rightUsers++;
            }
            users.get(user.id).isRight = user.isRight;
        });

        io.emit("update_users", Array.from(users.values()));
        if (rightUsers === 0){
            io.emit("obstacle::wrong_answer");
        } else {
            io.emit("obstacle::right_answer");
        }
    });

    socket.on("obstacle::hide_answers", () => {
        io.emit("obstacle::hide_answers");
    });

    socket.on("obstacle::show_image", (data) => {
        io.emit("obstacle::show_image", data);
    });

    socket.on("obstacle::update_obstacle", (data) => {
        io.emit("obstacle::update_obstacle", data);
    });

    socket.on("obstacle::answer_obstacle", () => {
        if (users.get(socket.id) && !users.get(socket.id).isAnswering){
            users.get(socket.id).isAnswering = true;
            users.get(socket.id).answerIndex = answerIndex++;
            io.emit("update_users", Array.from(users.values()));
            io.emit("obstacle::answer_obstacle");
        }
    });

    socket.on("obstacle::check_answer_obstacle", (checked_users, obstacle_questions) => {
        let rightUser = null;
        checked_users.forEach((user) => {
            if (user.isRight){
                rightUser = user;
            }
            if (users.get(user.id)){
                users.get(user.id).isAnswering = false;
            }
        });

        if (rightUser){
            let answeredQuestions = 0;
            obstacle_questions.forEach((question) => {
                if (question.isSelected || question.isSelected){
                    answeredQuestions++;
                }
                question.isRight = true;
            });
            users.get(rightUser.id).score += 70 - 10 * answeredQuestions;
            io.emit("obstacle::right_answer_obstacle");


            io.emit("obstacle::update_obstacle", obstacle_questions);
        } else {
            io.emit("obstacle::wrong_answer");
        }
        io.emit("update_users", Array.from(users.values()));
    });

    socket.on("obstacle::reset_answer_obstacle", () => {
        answerIndex = 1;
        for (const [id, user] of users) {
            user.isAnswering = false;
        }
        io.emit("update_users", Array.from(users.values()));
    });

    socket.on("acceleration::question", (question) => {
        for (const [id, user] of users) {
            user.answer = "";
            user.answerTime = 0;
        }
        io.emit("update_users", Array.from(users.values()));
        io.emit("acceleration::question", question);
    });

    socket.on("acceleration::answer_time", (time) => {
        isAllowAnswer = true;
        io.emit("acceleration::answer_time", time);
    });

    socket.on("acceleration::answer", (answer) => {
        let answerTime = Number(process.hrtime.bigint() - startAnswerTime) / 1e9;
        if (isAllowAnswer){
            users.get(socket.id).answerTime = answerTime.toFixed(3);
            users.get(socket.id).answer = answer.toUpperCase();
            io.emit("update_users", Array.from(users.values()));
        }
    });

    socket.on("acceleration::show_users_answers", () => {
        for (const [id, user] of users) {
            user.isRight = true;
        }
        let sortedUsers = Array.from(users.values()).sort((a, b) => {
            if (a.answer && b.answer){
                return a.answerTime - b.answerTime;
            } else {
                return b.answer.length - a.answer.length;
            }
        });

        io.emit("update_users", sortedUsers);
        io.emit("acceleration::show_users_answers");
    });

    socket.on("acceleration::show_answer", () => {
        io.emit("acceleration::show_answer");
    });

    socket.on("acceleration::hide_answer", () => {
        io.emit("acceleration::hide_answer");
    });

    socket.on("acceleration::check_answer", (checked_users) => {
        let rightUsers = 0;
        let score = 40;

        checked_users.sort((a, b) => {
            if (a.answer && b.answer){
                return a.answerTime - b.answerTime;
            } else {
                return b.answer.length - a.answer.length;
            }
        });

        checked_users.forEach((user) => {
            if (user.isRight){
                users.get(user.id).score = users.get(user.id).score + score;
                user.score = user.score + score;
                score = score - 10;
                rightUsers++;
            }
            users.get(user.id).isRight = user.isRight;
        });

        io.emit("update_users", checked_users);
        if (rightUsers === 0){
            io.emit("acceleration::wrong_answer");
        } else {
            io.emit("acceleration::right_answer");
        }
    });

    socket.on("acceleration::hide_users_answers", () => {
        io.emit("update_users", Array.from(users.values()));
        io.emit("acceleration::hide_users_answers");
    });

    socket.on("finish::individual_start", (currentId) => {
        for (const [id, user] of users) {
            user.isSelected = id === currentId;
            user.isAnswering = id === currentId;
        }
        io.emit("finish::individual_start");
        io.emit("update_users", Array.from(users.values()));
    });

    socket.on("finish::package", (packageQuestion) => {
        io.emit("finish::package", packageQuestion);
    });

    socket.on("finish::choose_package_done", () => {
        io.emit("finish::choose_package_done");
    });

    socket.on("finish::using_hopeful_star", (value) => {
        io.emit("finish::using_hopeful_star", value);
    });

    socket.on("finish::question", (question) => {
        io.emit("finish::question", question);
        for (const [id, user] of users) {
            if (user.isSelected){
                user.isAnswering = true;
            } else {
                user.isAnswering = false;
            }
        }
        io.emit("update_users", Array.from(users.values()));
    });

    socket.on("finish::play_question_video", () => {
        io.emit("finish::play_question_video");
    })

    socket.on("finish::answer_time_15s", () => {
        io.emit("finish::answer_time_15s");
    });

    socket.on("finish::answer_time_20s", () => {
        io.emit("finish::answer_time_20s");
    });

    socket.on("finish::right_answer", (isUsingHopefulStar, questionScore) => {
        let userAnsweringId = null;
        let userSelectedId = null;
        for (const [id, user] of users) {
            if (user.isAnswering) {
                userAnsweringId = id;
            }
            if (user.isSelected){
                userSelectedId = id;
            }
        }
        if (userAnsweringId === userSelectedId){
            if (isUsingHopefulStar) {
                users.get(userAnsweringId).score += questionScore * 2;
            } else {
                users.get(userAnsweringId).score += questionScore;
            }
        } else {
            if (!isUsingHopefulStar) {
                users.get(userAnsweringId).score += questionScore;
                users.get(userSelectedId).score -= questionScore;
                if (users.get(userSelectedId).score < 0){
                    users.get(userSelectedId).score = 0;
                }
            } else {
                users.get(userAnsweringId).score += questionScore;
            }
        }
        io.emit("finish::right_answer");
        io.emit("update_users", Array.from(users.values()));
    });

    socket.on("finish::wrong_answer", (isUsingHopefulStar, questionScore) => {
        let userAnsweringId = null;
        let userSelectedId = null;
        for (const [id, user] of users) {
            if (user.isAnswering) {
                userAnsweringId = id;
            }
            if (user.isSelected){
                userSelectedId = id;
            }
        }
        if (userAnsweringId === userSelectedId){
            if (isUsingHopefulStar) {
                users.get(userAnsweringId).score -= questionScore;
            }
        } else {
            users.get(userAnsweringId).score -= questionScore / 2;
            if (users.get(userAnsweringId).score < 0){
                users.get(userAnsweringId).score = 0;
            }
        }
        io.emit("finish::wrong_answer");
        io.emit("update_users", Array.from(users.values()));
    });

    socket.on("finish::allow_other_answer", () => {
        isAllowAnswer = true;
       io.emit("finish::allow_other_answer");
    });

    socket.on("finish::answer", (currentId) => {
        if (isAllowAnswer){
            isAllowAnswer = false;
            for (const [id, user] of users) {
                user.isAnswering = id === currentId;
            }
            io.emit("update_users", Array.from(users.values()));
            io.emit("finish::answer");
        }
    });

    socket.on("summary", () => {
        io.emit("summary");
    });

    socket.on("update_users", (updated_users) => {
        users.clear();
        updated_users.forEach((user) => {
            users.set(user.id, user);
        });
        io.emit("update_users", Array.from(users.values()));
    });



});

const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/build", "index.html"));
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
