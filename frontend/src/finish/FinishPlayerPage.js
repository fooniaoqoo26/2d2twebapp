import {useEffect, useRef, useState} from "react";
import {audios} from "../common/component/AudioPreloader";
// import hopefulStarGif from "../../public/images/hopeful_star.gif";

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
                    let fullVideoUrl = (window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/uploads/" + question.video;
                    loadVideo(fullVideoUrl).then(r => console.log("Load video done!"));
                }
            });

            props.socket.on("finish::play_question_video", () => {
                if (videoRef?.current) {
                    videoRef?.current?.play();
                }
            })

            props.socket.on("finish::answer_time_15s", () => {
                audios.finish15SThinking.play();
            });

            props.socket.on("finish::answer_time_20s", () => {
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
    return (
        <div>
            {isShowPackage ? <div className="finish-package-container">
                <div className="finish-package">
                    {packageQuestion["20"].map((question, index) =>
                        <input type="checkbox" checked={question}/>
                    )}
                </div>
                <div className="finish-package">
                    {packageQuestion["30"].map((question, index) =>
                        <input type="checkbox" checked={question}/>
                    )}
                </div>
            </div> : <div>
                {isUsingHopefulStar ? <img src="images/hopeful_star.gif" alt="" width="100"/> : null}
                <h1>{props.time}</h1>
                <h3>{question?.question}</h3>
                {question?.image ?
                    <img width="480" alt=""
                         src={(window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/uploads/" + question?.image}/> : null}
                {question?.video ? <video src={videoUrl} preload="auto" width="480" ref={videoRef}/> : null}
            </div>}

            {
                props.users.filter((user) => user.isSelected)?.[0]?.id !== props.socket.id
                    ? <button onClick={() => answerQuestion()}>Giành quyền trả lời</button>
                    : null
            }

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
    );
}