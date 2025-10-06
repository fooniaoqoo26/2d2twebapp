import {useEffect, useRef, useState} from "react";
import UserAnswer from "../common/component/UsersAnswer";
import {audios} from "../common/component/AudioPreloader";

export default function AccelerationPlayerPage(props) {

    const [isShowAnswer, setIsShowAnswer] = useState(false);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState("");
    const [videoUrl, setVideoUrl] = useState(null);
    const videoRef = useRef(null);

    useEffect(() => {

        props.socket.on("acceleration::question", (question) => {
            setQuestion(question);
            audios.accelerationShowQuestion.play();
            if (question.video) {
                let fullVideoUrl = (window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/uploads/" + question.video;
                loadVideo(fullVideoUrl).then(r => console.log("Load video done!"));
            }
        });

        props.socket.on("acceleration::answer_time", (time) => {
            switch (time) {
                case 10:
                    audios.acceleration10S.play();
                    break;
                case 20:
                    audios.acceleration20S.play();
                    break;
                case 30:
                    audios.acceleration30S.play();
                    break;
                case 40:
                    audios.acceleration40S.play();
                    if (videoRef?.current) {
                        videoRef?.current?.play();
                    }
                    break;
            }

        });

        props.socket.on("acceleration::show_answers", () => {
            setIsShowAnswer(true);
            audios.accelerationShowAnswer.play();
        });

        props.socket.on("acceleration::hide_answers", () => {
            setIsShowAnswer(false);
        });

        props.socket.on("acceleration::wrong_answer", () => {
            audios.accelerationWrongAnswer.play();
        });

        props.socket.on("acceleration::right_answer", () => {
            audios.accelerationRightAnswer.play();
        })

        return () => {

        };
    }, [props.socket]);

    const submitAnswer = () => {
        props.socket.emit("acceleration::answer", answer);
    }

    const onAnswerKeyDown = (e) => {
        if (e.key === 'Enter' && answer.trim()){
            submitAnswer();
        }
    }

    const loadVideo = async (url) => {
        const res = await fetch(url);
        const blob = await res.blob();
        setVideoUrl(URL.createObjectURL(blob));
    };

    return isShowAnswer
        ? <UserAnswer users={props.users} socket={props.socket}/> :
        <div>
            <h1>{props.time}</h1>
            <h3>{question?.question}</h3>
            {question?.image ?
                <img alt="" src={(window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/uploads/" + question?.image}/> : null}
            {question?.video ? <video src={videoUrl} preload="auto" width="480" ref={videoRef}/> : null}
            <input
                value={answer}
                onKeyDown={(e) => onAnswerKeyDown(e)}
                onChange={(e) => setAnswer(e.target.value)}/>
            <div className="user-container">
                <table>
                    <thead>
                    <tr>
                        <th>Họ tên</th>
                        <th>Điểm</th>
                        <th>Câu trả lời</th>
                        <th>Thời gian</th>
                    </tr>
                    </thead>
                    <tbody>
                    {props.users.map((user, index) => (
                        <tr key={index} className={user.isAnswering ? "is-selecting" : ""}>
                            <td>{user.username}</td>
                            <td>{user.score}</td>
                            <td>{user.id === props.socket.id ? user.answer : ""}</td>
                            <td>{user.id === props.socket.id ? user.answerTime : ""}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>
        </div>
}