import {useEffect, useState} from "react";
import { audios } from "../common/component/AudioPreloader";

export default function StartPlayerPage(props) {

    const [question, setQuestion] = useState("");
    const [isShowAnswerButton, setIsShowAnswerButton] = useState(false);
    useEffect(() => {

        props.socket.on("start::start", () => {
            audios.startStart.play();
        });

        props.socket.on("start::question", (question) => {
            setQuestion(question);
        });

        props.socket.on("start::individual::start", () => {
            setIsShowAnswerButton(false);
            setQuestion("");
            audios.startIndividualTurn.play();
        });

        props.socket.on("start::individual::true", () => {
            audios.startRightAnswer.play();
        });

        props.socket.on("start::individual::false", () => {
            audios.startWrongAnswer.play();
        });

        props.socket.on("start::individual::finish", () => {
            audios.startFinish.play();
        });

        props.socket.on("start::common::start", () => {
            setIsShowAnswerButton(true);
            setQuestion("");
            audios.startIndividualTurn.play();
        });

        props.socket.on("start::common::answer", () => {
            audios.startAnswer.play();
        });

        props.socket.on("start::common::true", () => {
            audios.startRightAnswer.play();
        });

        props.socket.on("start::common::false", () => {
           audios.startWrongAnswer.play();
        });

        return () => {

        };
    }, [props.socket]);

    const answer = () => {
        props.socket.emit("start::common::answer", props.socket.id);
    }

    return <div>
        <h3>Câu hỏi: {question}</h3>
        {question?.image ? <img src={(window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/uploads/" + question.image}/> : null}
        {isShowAnswerButton ? <button onClick={() => answer()}>Trả lời</button> : null}
        <div className="user-container">
            <table>
                <thead>
                <tr>
                    <th>Họ tên</th>
                    <th>Điểm</th>
                </tr>
                </thead>
                <tbody>
                {props.users.map((user, index) => (
                    <tr key={index} className={user.isAnswering ? "is-selecting" : ""}>
                        <td>{user.username}</td>
                        <td>{user.score}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    </div>
}