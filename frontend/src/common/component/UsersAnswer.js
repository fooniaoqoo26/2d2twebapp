import {useEffect} from "react";
import { audios } from "./AudioPreloader";

export default function UserAnswer(props) {

    useEffect(() => {

        if (props.socket) {
            props.socket.on("obstacle::right_answer", () => {
                audios.obstacleRightAnswer.play();
            });

            props.socket.on("obstacle::wrong_answer", () => {
                audios.obstacleWrongAnswer.play();
            });
        }

        return () => {

        };
    }, [props.socket]);

    const answerObstacle = () => {
        props.socket.emit("obstacle::answer_obstacle");
    }

    return (
        <div className="page user-answer-page">
            <div className="user-id">ID: {props.socket.id}</div>
            {props.isViewer || props.round !== 3 ? null :
                <button className="user-answer-obstacle-button" onClick={() => answerObstacle()}>Trả lời CNV</button>}
            <img className="logo" src={"images/logo.png"} alt=""/>
            <div className="user-answer-list">
                {props.users.map((user, i) => {
                    return <div key={i} className={user.isRight ? "user-answer-item" : "user-answer-item wrong-answer"}>
                        <div className="user-answer-item-name">{user.username}</div>
                        <div>{user.answer}</div>
                        <div>{user.answerTime}</div>
                    </div>
                })}
            </div>
            <div className="user-answer-obstacle-list-container">
                {props.users.filter((user) => user.isAnswering).sort((a, b) => b.answerIndex - a.answerIndex).map((user, i) => {
                    return <div className="user-answer-obstacle-item" key={i}>
                        <div>{user.username}</div>
                        <div>{user.answerIndex}</div>
                    </div>
                })}
            </div>
        </div>
    );
}