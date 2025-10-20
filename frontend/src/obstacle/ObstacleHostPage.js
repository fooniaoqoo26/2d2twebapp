import {useEffect, useState} from "react";

export default function ObstacleHostPage(props) {

    useEffect(() => {

        console.log(props.obstacleQuestions);
        props.socket.on("obstacle::start", () => {

        })


        return () => {

        };
    }, [props.obstacleQuestions]);

    const selectQuestion = (index) => {
        let questions = props.obstacleQuestions.map((question, i) => {
            return {
                ...question,
                isSelecting : i === index
            }
        });
        props.setObstacleQuestions([...questions]);
        props.socket.emit("obstacle::question", questions);
    }

    const startAnswerTime = () => {
        props.socket.emit("obstacle::answer_time");
        props.socket.emit("start_count", 15);
    }

    const checkAnswer = () => {
        props.socket.emit("obstacle::check_answer", props.users);
    }

    const onChangeUserChecked = (e, index) => {
        let users = [...props.users];
        users[index].isRight = e.target.checked;
        props.setUsers(users);
    }

    const onChangeQuestionSelecting = (e, index) => {
        let questions = [...props.obstacleQuestions];
        questions[index].isSelecting = e.target.checked;
        props.setObstacleQuestions(questions);
    }

    const onChangeQuestionSelected = (e, index) => {
        let questions = [...props.obstacleQuestions];
        questions[index].isSelected = e.target.checked;
        props.setObstacleQuestions(questions);
    }

    const onChangeQuestionRight = (e, index) => {
        let questions = [...props.obstacleQuestions];
        questions[index].isRight = e.target.checked;
        props.setObstacleQuestions(questions);
    }

    const finishObstacle = () => {
        props.socket.emit("obstacle::finish");
    }

    const showAnswers = () => {
        props.socket.emit("obstacle::show_answers");
    }

    const hideAnswers = () => {
        props.socket.emit("obstacle::hide_answers");
        let rightUsers = 0;
        props.users.forEach((user) => {
            if (user.isRight) {
                rightUsers++;
            }
        });
        if (rightUsers === 0) {
            let obstacleQuestions = [...props.obstacleQuestions];
            obstacleQuestions.forEach((question, i) => {
                if (question.isSelecting) {
                    question.isRight = false;
                    question.isSelected = true;
                    question.isSelecting = false;
                }
            });
            props.setObstacleQuestions(obstacleQuestions);
            props.socket.emit("obstacle::update_obstacle", obstacleQuestions);
        }
    }

    const showImages = () => {
        let obstacleQuestions = [...props.obstacleQuestions];
        let rightUsers = 0;
        props.users.forEach((user) => {
            if (user.isRight) {
                rightUsers++;
            }
        });
        obstacleQuestions.forEach((question, i) => {
            if (question.isSelecting) {
                question.isRight = rightUsers > 0;
                question.isSelected = true;
                question.isSelecting = false;
            }
        });
        props.setObstacleQuestions(obstacleQuestions);
        if (rightUsers > 0){
            props.socket.emit("obstacle::show_image", obstacleQuestions);
        } else {
            props.socket.emit("obstacle::update_obstacle", obstacleQuestions);
        }
    }

    const updateObstacle = () => {
        props.socket.emit("obstacle::update_obstacle", props.obstacleQuestions);
    }

    const checkAnswerObstacle = () => {
        props.socket.emit("obstacle::check_answer_obstacle", props.users, props.obstacleQuestions);
    }

    const resetAnswerObstacle = () => {
        props.socket.emit("obstacle::reset_answer_obstacle");
    }

    const playAudio = () => {
        props.socket.emit("obstacle::play_audio");
    }

    return <div>
        <h3>{props.time}</h3>
        <button onClick={() => selectQuestion(0)}>Hàng ngang 1</button>
        <button onClick={() => selectQuestion(1)}>Hàng ngang 2</button>
        <button onClick={() => selectQuestion(2)}>Hàng ngang 3</button>
        <button onClick={() => selectQuestion(3)}>Hàng ngang 4</button>
        <button onClick={() => selectQuestion(4)}>Ô trung tâm</button>
        <h1></h1>
        <button onClick={() => playAudio()}>Phát audio</button>
        <button onClick={() => startAnswerTime()}>15 giây</button>
        <button onClick={() => checkAnswer()}>Chấm điểm</button>
        <button onClick={() => showAnswers()}>Mở câu trả lời</button>
        <button onClick={() => hideAnswers()}>Đóng câu trả lời</button>
        <button onClick={() => showImages()}>Mở hình ảnh</button>
        <button onClick={() => updateObstacle()}>Cập nhật CNV</button>
        <button onClick={() => checkAnswerObstacle()}>Chấm điểm CNV</button>
        <button onClick={() => resetAnswerObstacle()}>Reset bấm chuông</button>
        <button onClick={() => finishObstacle()}>Kết thúc vòng thi</button>

        <h1>Câu hỏi vượt chướng ngại vật</h1>
        <div>
            <table>
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Đang chọn</th>
                    <th>Đã chọn</th>
                    <th>Đúng</th>
                </tr>
                </thead>
                <tbody>
                {props.obstacleQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question?.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>
                            <input type="checkbox"
                                   checked={question.isSelecting}
                                   onChange={(e) => onChangeQuestionSelecting(e, index)}
                            />
                        </td>
                        <td>
                            <input type="checkbox"
                                   checked={question.isSelected}
                                   onChange={(e) => onChangeQuestionSelected(e, index)}
                            />
                        </td>
                        <td>
                            <input type="checkbox"
                                   checked={question.isRight}
                                   onChange={(e) => onChangeQuestionRight(e, index)}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>

        <h3>Danh sách thí sinh</h3>
        <div className="user-container">
            <table>
                <thead>
                <tr>
                    <th>Họ tên</th>
                    <th>Điểm</th>
                    <th>Câu trả lời</th>
                    <td>Thời gian</td>
                    <th>Trả lời đúng</th>
                </tr>
                </thead>
                <tbody>
                {props.users.map((user, index) => (
                    <tr key={index} className={user.isAnswering ? "is-selecting" : ""}>
                        <td>{user.username}</td>
                        <td>{user.score}</td>
                        <td>
                            <input value={user.answer}/>
                        </td>
                        <td>{user.answerTime}</td>
                        <td>
                            <input
                                type="checkbox"
                                checked={user.isRight}
                                onChange={(e) => onChangeUserChecked(e, index)}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    </div>
}