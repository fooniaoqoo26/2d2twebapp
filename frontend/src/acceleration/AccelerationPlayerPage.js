import {useEffect, useRef, useState} from "react";
import UserAnswer from "../common/component/UsersAnswer";
import {audios} from "../common/component/AudioPreloader";
import "./AccelerationPlayerPage.css";

export default function AccelerationPlayerPage(props) {

    const [isShowUsersAnswer, setIsShowUsersAnswer] = useState(false);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState("");
    const [videoUrl, setVideoUrl] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [answerImageUrl, setAnswerImageUrl] = useState(null);
    const videoRef = useRef(null);
    const [isAllowAnswer, setIsAllowAnswer] = useState(false);
    const [isShowAnswer, setIsShowAnswer] = useState(false);

    useEffect(() => {

        props.socket.on("acceleration::question", (question) => {
            setQuestion(question);
            audios.accelerationShowQuestion.play();
            if (question.video) {
                let fullVideoUrl = (window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + question.video;
                if (question.video.startsWith("http")) {
                    fullVideoUrl = "http://" + window.location.hostname + ":8080/api/proxy?url=" + encodeURIComponent(question.video);
                }
                console.log(fullVideoUrl);
                loadVideo(fullVideoUrl).then(r => console.log("Load video done!"));
            }
            if (question.image){
                let fullImageUrl = (window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + question.image;
                if (question.image?.startsWith("http")){
                    fullImageUrl = "http://" + window.location.hostname + ":8080/api/proxy?url=" + encodeURIComponent(question.image);
                }
                setImageUrl(fullImageUrl);
                let fullAnswerImageUrl = (window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + question.answerImage;
                if (question.answerImage?.startsWith("http")){
                    fullAnswerImageUrl = "http://" + window.location.hostname + ":8080/api/proxy?url=" + encodeURIComponent(question.answerImage);
                }
                setAnswerImageUrl(fullAnswerImageUrl);
            }
            setIsAllowAnswer(false);
        });

        props.socket.on("acceleration::answer_time", (time) => {
            setIsAllowAnswer(true);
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

        props.socket.on("acceleration::show_users_answers", () => {
            setIsShowUsersAnswer(true);
            audios.accelerationShowAnswer.play();
        });

        props.socket.on("acceleration::hide_users_answers", () => {
            setIsShowUsersAnswer(false);
        });

        props.socket.on("acceleration::show_answer", () => {
            setIsShowAnswer(true);
        });

        props.socket.on("acceleration::hide_answer", () => {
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
        if (e.key === 'Enter' && answer.trim()) {
            submitAnswer();
            setAnswer("");
        }
    }

    const loadVideo = async (url) => {
        const res = await fetch(url);
        const blob = await res.blob();
        setVideoUrl(URL.createObjectURL(blob));
    };

    const getCurrentAnswer = () => {
        let currentUser = props.users.filter((i) => i.id === props.socket.id)?.[0];
        if (currentUser) {
            return <div className="acceleration-current-answer">
                <h3 className="">Câu trả lời của bạn: {currentUser.answer}</h3>
                <h3>{currentUser.answerTime}</h3>
            </div>
        } else {
            return <h3></h3>
        }
    }

    return isShowUsersAnswer
        ? <UserAnswer users={props.users} socket={props.socket}/> :
        <div className="page start-player-page">
            <div className="user-id">ID: {props.socket.id}</div>
            <img className="logo" src={"images/logo.png"} alt=""/>
            <h1 className="page-title">TĂNG TỐC</h1>
            <div className="acceleration-question-container">
                <div className="acceleration-question">{question?.question}</div>
                {!isShowAnswer && question?.video ? <video src={videoUrl} preload="auto" ref={videoRef}/> : null}
                {!isShowAnswer && question?.image ? <img
                    src={imageUrl}/> : null}
                {isShowAnswer && question?.answerImage ? <img
                    src={answerImageUrl}/> : null}
                {getCurrentAnswer()}
                <input
                    placeholder="Nhập câu trả lời, Enter để gửi"
                    value={answer}
                    onKeyDown={(e) => onAnswerKeyDown(e)}
                    onChange={(e) => setAnswer(isAllowAnswer ? e.target.value : "")}/>
            </div>


            <div className="acceleration-user-container">
                <div className="time">{props.time}</div>
                <div className="user-list">
                    {props.users.map((user, index) => (
                        <div key={index}
                             className={user.isAnswering ? "user-list-item is-selecting" : "user-list-item"}>
                            <div>{user.username}</div>
                            <div>{user.score}</div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
}

