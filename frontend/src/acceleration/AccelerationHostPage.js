import {useEffect, useState} from "react";

export default function AccelerationHostPage(props) {

    const [currentIndex, setCurrentIndex] = useState(-1);
    useEffect(() => {


        return () => {

        };
    }, []);

    const previousQuestion = () => {
        if (currentIndex > 0){
            let previousIndex = currentIndex - 1;
            props.socket.emit("acceleration::question", props.accelerationQuestions?.[previousIndex]);
            setCurrentIndex(previousIndex);
        }
    }

    const nextQuestion = () => {
        if (currentIndex < props.accelerationQuestions.length - 1){
            let nextIndex = currentIndex + 1;
            props.socket.emit("acceleration::question", props.accelerationQuestions?.[nextIndex]);
            setCurrentIndex(nextIndex);
        }
    }

    const startAnswerTime = () => {
        props.socket.emit("acceleration::answer_time", (currentIndex + 1) * 10);
        props.socket.emit("start_count", (currentIndex + 1) * 10);
    }

    const showUsersAnswers = () => {
        props.socket.emit("acceleration::show_users_answers");
    }

    const checkAnswer = () => {
        props.socket.emit("acceleration::check_answer", props.users);
    }

    const hideUsersAnswers = () => {
        props.socket.emit("acceleration::hide_users_answers");
    }

    const showAnswer = () => {
        props.socket.emit("acceleration::show_answer");
    }

    const hideAnswer = () => {
        props.socket.emit("acceleration::hide_answer");
    }

    const finishAcceleration = () => {

    }

    const onChangeUserChecked = (e, index) => {
        let users = [...props.users];
        users[index].isRight = e.target.checked;
        props.setUsers(users);
    }

    return <div>
        <button onClick={() => previousQuestion()}>Câu trước</button>
        <button onClick={() => nextQuestion()}>Câu tiếp theo</button>
        <button onClick={() => startAnswerTime()}>Thời gian</button>
        <button onClick={() => checkAnswer()}>Chấm điểm</button>
        <button onClick={() => showUsersAnswers()}>Mở câu trả lời thí sinh</button>
        <button onClick={() => hideUsersAnswers()}>Đóng câu trả lời thí sinh</button>
        <button onClick={() => showAnswer()}>Hiển thị đáp án</button>
        <button onClick={() => hideAnswer()}>Ẩn đáp án</button>
        <button onClick={() => finishAcceleration()}>Kết thúc lượt thi</button>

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

        <h1>Câu hỏi tăng tốc</h1>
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
                    <th>Hình ảnh đáp án</th>
                </tr>
                </thead>
                <tbody>
                {props.accelerationQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question?.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.answerImage}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    </div>
}