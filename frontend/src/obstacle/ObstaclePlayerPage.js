import {useEffect, useRef, useState} from "react";
import ObstacleItem from "../common/component/ObstacleItem";
import { audios } from "../common/component/AudioPreloader";
import UserAnswer from "../common/component/UsersAnswer";
import './ObstaclePlayerPage.css';

export default function ObstaclePlayerPage(props) {

    const [obstacleQuestions, setObstacleQuestions] = useState([]);
    const [answer, setAnswer] = useState("");
    const [isShowAnswer, setIsShowAnswer] = useState(false);
    const [isShowQuestion, setIsShowQuestion] = useState(false);
    const [isAllowAnswer, setIsAllowAnswer] = useState(false);
    const [audioUrl, setAudioUrl] = useState(null);
    const audioRef = useRef(null);

    useEffect(() => {

        props.socket.on("obstacle::start", (question) => {
            setObstacleQuestions(question);
        })

        props.socket.on("obstacle::question", async (questions) => {
            setObstacleQuestions(questions);
            setIsShowQuestion(false);
            let selectingQuestion = questions?.filter((i) => i.isSelecting === true)?.[0];
            if (selectingQuestion?.audio){
                let fullAudioUrl = (window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + selectingQuestion.audio;
                if (selectingQuestion.audio.startsWith("http")){
                    fullAudioUrl = "http://" + window.location.hostname + ":8080/api/proxy?url=" + encodeURIComponent(selectingQuestion.audio);
                }
                setAudioUrl(fullAudioUrl);
            }
            audios.obstacleChooseQuestion.play();
            audios.obstacleChooseQuestion.onended = () => {
                setIsShowQuestion(true);
                audios.obstacleShowQuestion.play();
            }
            setIsAllowAnswer(false);
        });

        props.socket.on("obstacle::play_audio", () => {
            console.log(audioUrl);
            if (audioRef?.current) {
                audioRef?.current?.play();
            }
        })

        props.socket.on("obstacle::answer_time", () => {
            setIsAllowAnswer(true);
            audios.obstacleAnswerTime.play();
        });

        props.socket.on("obstacle::show_answers", () => {
            audios.obstacleShowAnswer.play();
            setIsShowAnswer(true);
        });

        props.socket.on("obstacle::hide_answers", () => {
            setIsShowAnswer(false);
        });

        props.socket.on("obstacle::right_answer", () => {
            audios.obstacleRightAnswer.play();
        });

        props.socket.on("obstacle::wrong_answer", () => {
            audios.obstacleWrongAnswer.play();
        });

        props.socket.on("obstacle::show_image", (data) => {
            audios.obstacleShowImage.play();
            setObstacleQuestions(data);
        });

        props.socket.on("obstacle::answer_obstacle", () => {
           audios.obstacleAnswer.play();
        });

        props.socket.on("obstacle::right_answer_obstacle", () => {
            audios.obstacleRightAll.play();
        });

        props.socket.on("obstacle::update_obstacle", (data) => {
            setObstacleQuestions(data);
        });

        return () => {

        };
    }, [props.socket]);

    const getCurrentQuestion = () => {
        let selectingQuestion = obstacleQuestions?.filter((i) => i.isSelecting === true)?.[0];
        if (selectingQuestion && isShowQuestion){
            return <div>
                <h2>{selectingQuestion.question}</h2>
            </div>
        } else {
            return <h2></h2>
        }
    }

    const getCurrentAnswer = () => {
        let currentUser = props.users.filter((i) => i.id === props.socket.id)?.[0];
        if (currentUser) {
            return <h3>Câu trả lời của bạn: {currentUser.answer}</h3>
        } else {
            return <h3></h3>
        }
    }
    const submitAnswer = () => {
        props.socket.emit("obstacle::answer", answer);
    }

    const answerObstacle = () => {
        props.socket.emit("obstacle::answer_obstacle");
    }

    const onAnswerKeyDown = (e) => {
        if (e.key === 'Enter' && answer.trim()){
            submitAnswer();
            setAnswer("");
        }
    }

    return isShowAnswer
        ? <UserAnswer users={props.users} socket={props.socket} round={props.round} isViewer={props.isViewer}/>
        : <div className="page obstacle-player-page">
            <div className="user-id">ID: {props.socket.id}</div>
            <img className="logo" src={"images/logo.png"} alt=""/>
            <h1 className="obstacle-page-title">VƯỢT CHƯỚNG NGẠI VẬT</h1>
            <div className="row">
                <div className="obstacle-image-container">
                    <img
                        className="obstacle-image"
                        src={(window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + obstacleQuestions?.[5]?.image}/>
                    {obstacleQuestions?.[0]?.isRight ? null : <h2 className="obstacle-quarter-1">1</h2>}
                    {obstacleQuestions?.[1]?.isRight ? null : <h2 className="obstacle-quarter-2">2</h2>}
                    {obstacleQuestions?.[2]?.isRight ? null : <h2 className="obstacle-quarter-3">3</h2>}
                    {obstacleQuestions?.[3]?.isRight ? null : <h2 className="obstacle-quarter-4">4</h2>}
                    {obstacleQuestions?.[4]?.isRight ? null : <h2 className="obstacle-quarter-center"></h2>}
                </div>
                <div className="obstacle-circle-row-container">
                    {obstacleQuestions?.[5]?.isRight
                        ? <h1>Chướng ngại vật: {obstacleQuestions?.[5]?.answer}</h1>
                        : <h1>Chướng ngại vật có {obstacleQuestions?.[5]?.answer?.replace(/\s/g, "")?.length} chữ
                            cái</h1>}
                    <ObstacleItem question={obstacleQuestions?.[0]}/>
                    <ObstacleItem question={obstacleQuestions?.[1]}/>
                    <ObstacleItem question={obstacleQuestions?.[2]}/>
                    <ObstacleItem question={obstacleQuestions?.[3]}/>
                </div>
            </div>
            <div className="row">
                <div className="obstacle-question-container">
                    {getCurrentQuestion()}
                    <audio src={audioUrl} preload="auto" ref={audioRef}/>
                    <h1>{props.time}</h1>
                    {props.isViewer ? null
                        : <div className="obstacle-answer-container">
                            {getCurrentAnswer()}
                            <div className="obstacle-input-container">
                                {props.isViewer ? null :
                                    <input value={answer}
                                           className="answer-input"
                                           placeholder="Nhập câu trả lời, Enter để gửi"
                                           onChange={(e) => setAnswer(isAllowAnswer ? e.target.value : "")}
                                           onKeyDown={(e) => onAnswerKeyDown(e)}/>
                                }
                                {props.isViewer ? null : <button onClick={() => answerObstacle()}>Trả lời CNV</button>}
                            </div>
                        </div>}
                </div>
                <div className="obstacle-user-container">
                    <div className="obstacle-user-list">
                        {props.users.map((user, index) => (
                            <div key={index}
                                 className={user.isAnswering ? "obstacle-user-list-item is-selecting" : "obstacle-user-list-item"}>
                                <div>{user.username}</div>
                                <div>{user.answerIndex !== 0 ? user.answerIndex : null}</div>
                                <div>{user.score}</div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
}