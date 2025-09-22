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

    return (
        <div>
            {props.users.map((user, i) => {
                return <div key={i} className={user.isRight ? "" : "wrong-answer"}>
                    <div>{user.username}</div>
                    <div>{user.answer}</div>
                    <div>{user.answerTime}</div>
                </div>
            })}
        </div>
    );
}