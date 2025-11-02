import {useEffect, useState} from "react";
import { audios } from "../common/component/AudioPreloader";
import './StartPlayerPage.css';

export default function StartPlayerPage(props) {

    const [question, setQuestion] = useState("");
    const [questionAnswer, setQuestionAnswer] = useState("");
    const [isShowAnswerButton, setIsShowAnswerButton] = useState(false);
    useEffect(() => {

        props.socket.on("start::start", () => {
            audios.startStart.play();
        });

        props.socket.on("start::question", (question) => {
            setQuestion(question);
        });

        props.socket.on("start::show_answer", (answer) => {
            setQuestionAnswer(answer);
        });
        props.socket.on("start::individual::turn", () => {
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
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [props.socket]);

    const handleKeyDown = (e) => {
        if (e.code === "Space" || e.key === "Enter") {
            answer();
            e.preventDefault();
        }
    };


    const answer = () => {
        props.socket.emit("start::common::answer", props.socket.id);
    }

    return <div className="page start-player-page">
        <div className="user-id">ID: {props.socket.id}</div>
        <img className="logo" src={"images/logo.png"} alt=""/>
        <h1 className="page-title">KHỞI ĐỘNG</h1>
        <div className="question-container">
            <div className="question">{question}</div>
            {question?.image ? <img
                src={(window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/uploads/" + question.image}/> : null}
            {props.isMC ? <div className="question">{questionAnswer}</div> : null}
            {isShowAnswerButton && !props.isViewer ?
                <button className="start-answer-button" onClick={() => answer()}>Trả lời</button> : null}
        </div>


        <div className="user-container">
            <div className="time">{props.time}</div>
            <div className="user-list">
                {props.users.map((user, index) => (
                    <div key={index} className={user.isAnswering ? "user-list-item is-selecting" : "user-list-item"}>
                        <div>{user.username}</div>
                        <div>{user.score}</div>
                    </div>
                ))}
            </div>

        </div>
    </div>
}