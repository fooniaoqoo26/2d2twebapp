import {useEffect, useRef, useState} from "react";
import {audios} from "../common/component/AudioPreloader";
import "./FinishPlayerPage.css";

export default function FinishPlayerPage(props) {

    const [question, setQuestion] = useState(null);
    const [videoUrl, setVideoUrl] = useState("");
    const videoRef = useRef(null);
    const [packageQuestion, setPackageQuestion] = useState({
        20: [false, false, false],
        30: [false, false, false]
    });
    const [isShowPackage, setIsShowPackage] = useState(false);
    const [isUsingHopefulStar, setIsUsingHopefulStar] = useState(false);

    useEffect(() => {
        if (props.socket) {

            props.socket.on("finish::package", (newPackageQuestion) => {
                setPackageQuestion(newPackageQuestion);
            });

            props.socket.on("finish::individual_start", () => {
                setQuestion(null);
                audios.finishIndividualStart.play();
                audios.finishIndividualStart.onended = () => {
                    setIsShowPackage(true);
                    audios.finishChoosePackage.play();
                }
            });

            props.socket.on("finish::choose_package_done", () => {
                audios.finishChoosePackageDone.play();
                setIsShowPackage(false);
            });

            props.socket.on("finish::using_hopeful_star", (newUsingHopefulStar) => {
                setIsUsingHopefulStar(newUsingHopefulStar);
                if (newUsingHopefulStar) {
                    audios.finishHopefulStar.play();
                }
            });

            props.socket.on("finish::question", (question) => {
               setQuestion(question);
                if (question.video) {
                    let fullVideoUrl = (window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + question.video;
                    if (question.video.startsWith("http")) {
                        fullVideoUrl = "http://" + window.location.hostname + ":8080/api/proxy?url=" + encodeURIComponent(question.video);
                    }
                    loadVideo(fullVideoUrl).then(r => console.log("Load video done!"));
                }
            });

            props.socket.on("finish::play_question_video", () => {
                if (videoRef?.current) {
                    videoRef?.current?.play();
                }
            })

            props.socket.on("finish::answer_time_15s", () => {
                audios.finish15SThinking.volume = 0.5;
                audios.finish15SThinking.play();
            });

            props.socket.on("finish::answer_time_20s", () => {
                audios.finish20SThinking.volume = 0.5;
                audios.finish20SThinking.play();
            });

            props.socket.on("finish::allow_other_answer", () => {
                audios.finish5S.play();
            });

            props.socket.on("finish::answer", () => {
               audios.finishAnswer.play();
            });

            props.socket.on("finish::right_answer", () => {
                audios.finishRightAnswer.play();
            });

            props.socket.on("finish::wrong_answer", () => {
                audios.finishWrongAnswer.play();
            });

            props.socket.on("finish::individual_finish", () => {
                setQuestion(null);
                let newPackageQuestion = {};
                for (let key in packageQuestion) {
                    newPackageQuestion[key] = packageQuestion[key].map(() => false);
                }
                setPackageQuestion(newPackageQuestion);
                audios.finishIndividualFinish.play();
            });

        }

        return () => {

        };
    }, [props.socket]);

    const loadVideo = async (url) => {
        const res = await fetch(url);
        const blob = await res.blob();
        setVideoUrl(URL.createObjectURL(blob));
    };

    const answerQuestion = () => {
        props.socket.emit("finish::answer", props.socket.id);
    }

    const getUserListItemClassName = (user) => {
        let className = "finish-user-list-item";
        if (user.isAnswering){
            className += " is-selecting";
        }
        if (user.isSelected) {
            className += " finish-user-list-item-selected";
        }
        return className;
    }

    return (
        <div className="page finish-player-page">
            <div className="user-id">ID: {props.socket.id}</div>
            <img className="logo" src={"images/logo.png"} alt=""/>
            <h1 className="page-title">VỀ ĐÍCH</h1>
            {isUsingHopefulStar ? <img className="hopeful-star" src="images/hopeful_star.gif" alt=""/> : null}
            <div className="finish-user-container">
                <div className="finish-user-list">
                    {props.users.map((user, index) => (
                        <div key={index}
                             className={getUserListItemClassName(user)}>
                            <div>{user.username} ({user.score})</div>
                        </div>
                    ))}
                </div>

            </div>

            <div className="finish-content-container">
                {isShowPackage ? <div className="finish-package-container">
                        <div className="finish-package">
                            <h1>20 ĐIỂM</h1>
                            <div className="finish-package-list">
                                {packageQuestion["20"].map((question, index) =>
                                    <input type="checkbox" checked={question}/>
                                )}
                            </div>
                        </div>

                        <div className="finish-package">
                            <h1>30 ĐIỂM</h1>
                            <div className="finish-package-list">
                                {packageQuestion["30"].map((question, index) =>
                                    <input type="checkbox" checked={question}/>
                                )}
                            </div>
                        </div>

                    </div> :
                    <div className={"finish-question-container"}>

                        <div className="finish-question-left-container">
                            <h3>{question?.question}</h3>
                            {props.isViewer && question?.image ?
                                <img
                                    alt=""
                                    src={(window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + question?.image}/> : null}
                            {question?.video ? <video src={videoUrl} preload="auto" ref={videoRef}/> : null}
                            {props.isMC ? <div className="question">question?.answer</div> : null}
                        </div>
                        <div className="answer-button-container">
                            <h1>{props.time}</h1>
                            {
                                !props.isViewer && props.users.filter((user) => user.isSelected)?.[0]?.id !== props.socket.id
                                    ? <button onClick={() => answerQuestion()}>Giành quyền trả lời</button>
                                    : null
                            }
                        </div>
                    </div>
                }

            </div>


        </div>
    );
}