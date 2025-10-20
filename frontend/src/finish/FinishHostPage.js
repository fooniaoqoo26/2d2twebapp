import {useEffect, useState} from "react";

export default function FinishHostPage(props) {

    const [packageQuestion, setPackageQuestion] = useState({
        20: [false, false, false],
        30: [false, false, false]
    });
    const [isUsingHopefulStar, setIsUsingHopefulStar] = useState(false);
    const [question, setQuestion] = useState(null);

    useEffect(() => {
        if (props.socket) {
        }

        return () => {

        };
    }, [props.socket]);

    const onPackageChange = (e, index, type) => {
        let newPackage = {...packageQuestion};
        newPackage[type][index] = e.target.checked;
        if (e.target.checked) {
            if (type === "20"){
                newPackage["30"][index] = false;
            } else {
                newPackage["20"][index] = false;
            }
        }
        setPackageQuestion(newPackage);
        props.socket.emit("finish::package", newPackage);
    }

    const startIndividualTurn = (index) => {
        let newPackageQuestion = {};
        for (let key in packageQuestion) {
            newPackageQuestion[key] = packageQuestion[key].map(() => false);
        }
        setPackageQuestion(newPackageQuestion);
        props.socket.emit("finish::package", newPackageQuestion);
        props.socket.emit("finish::individual_start", props.users?.[index]?.id);
    }

    const choosePackage = () => {
        props.socket.emit("finish::choose_package_done");
    }

    const onChangeQuestionSelected = (e, index) => {
        let questions = [...props.finishQuestions];
        questions[index].isSelected = e.target.checked;
        props.setFinishQuestions(questions);
    }

    const usingHopefulStar = () => {
        let temp = !isUsingHopefulStar;
        props.socket.emit("finish::using_hopeful_star", temp);
        setIsUsingHopefulStar(temp);
    }

    const playQuestionVideo = () => {
        props.socket.emit("finish::play_question_video");
    }

    const chooseQuestion = (selectingQuestion) => {
        setQuestion(selectingQuestion);
        props.socket.emit("finish::question", selectingQuestion);
    }

    const startAnswerTime = () => {
        if (question.score === 20){
            props.socket.emit("finish::answer_time_15s");
            props.socket.emit("start_count", 15);
        } else {
            props.socket.emit("finish::answer_time_20s");
            props.socket.emit("start_count", 20);
        }
    }

    const rightAnswer = () => {
        props.socket.emit("finish::right_answer",isUsingHopefulStar, question.score);
    }

    const wrongAnswer = () => {
        props.socket.emit("finish::wrong_answer",isUsingHopefulStar, question.score);
    }

    const fiveSecond = () => {
        props.socket.emit("finish::allow_other_answer");
        props.socket.emit("start_count", 5);
    }

    const finishIndividualTurn = () => {
        props.socket.emit("finish::individual_finish");
    }

    return (
        <div>
            <button onClick={() => startIndividualTurn(0)}>Thí sinh 1</button>
            <button onClick={() => startIndividualTurn(1)}>Thí sinh 2</button>
            <button onClick={() => startIndividualTurn(2)}>Thí sinh 3</button>
            <button onClick={() => startIndividualTurn(3)}>Thí sinh 4</button>
            <button onClick={() => choosePackage()}>Chọn gói câu hỏi</button>
            <button onClick={() => usingHopefulStar()}>Ngôi sao hy vọng</button>
            <button onClick={() => playQuestionVideo()}>Phát video</button>
            <button onClick={() => startAnswerTime()}>Thời gian suy nghĩ</button>
            <button onClick={() => rightAnswer()}>Đúng</button>
            <button onClick={() => wrongAnswer()}>Sai</button>
            <button onClick={() => fiveSecond()}>5 giây</button>
            <button onClick={() => finishIndividualTurn()}>Kết thúc phần thi</button>
            <div className="finish-package-container">
                <div className="finish-package">
                    <div className="finish-package-list">
                        {packageQuestion["20"].map((question, index) =>
                            <input type="checkbox" checked={question}
                                   onChange={(e) => onPackageChange(e, index, "20")}/>
                        )}
                    </div>
                </div>
                <div className="finish-package">
                    <div className="finish-package-list">
                        {packageQuestion["30"].map((question, index) =>
                            <input type="checkbox" checked={question}
                                   onChange={(e) => onPackageChange(e, index, "30")}/>
                        )}
                    </div>
                </div>
            </div>

            <h1>Câu hỏi về đích</h1>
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
                        <th>Đã chọn</th>
                    </tr>
                    </thead>
                    <tbody>
                    {props.finishQuestions.map((question, index) => (
                        <tr key={index} onClick={() => chooseQuestion(question)}>
                            <td>{question?.index}</td>
                            <td>{question.question}</td>
                            <td>{question.answer}</td>
                            <td>{question.image}</td>
                            <td>{question.audio}</td>
                            <td>{question.video}</td>
                            <td>
                                <input type="checkbox"
                                       checked={question.isSelected}
                                       onChange={(e) => onChangeQuestionSelected(e, index)}
                                />
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>
        </div>
    );
}