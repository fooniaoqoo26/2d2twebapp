import {useEffect, useState} from "react";

export default function StartHostPage(props) {

    const [currentIndex, setCurrentIndex] = useState(-1);
    const [question, setQuestion] = useState("");

    useEffect(() => {

        props.socket.on("start::question", (question) => {
            setQuestion(question);
        });

        props.socket.on("start::individual::start", () => {
            setQuestion("");
        });

        props.socket.on("start::common::start", () => {
            setQuestion("");
        });

        return () => {

        };
    }, [props.socket]);

    const startIndividual = () => {
        setCurrentIndex(-1);
        props.socket.emit("start::individual::start");
    }

    const startIndividualTurn = (index) => {
        props.socket.emit("start::individual::turn", props.users?.[index]?.id);
        switch (index){
            case 0:
                setCurrentIndex(-1);
                break;
            case 1:
                setCurrentIndex(5);
                break;
            case 2:
                setCurrentIndex(11);
                break;
            case 3:
                setCurrentIndex(17);
                break;
        }
    }

    const nextIndividualQuestion = () => {
        if (currentIndex < props.individualStartQuestions.length - 1){
            let nextIndex = currentIndex + 1;
            props.socket.emit("start::question", props.individualStartQuestions?.[nextIndex]?.question);
            setCurrentIndex(nextIndex);
        }
    }

    const previousIndividualQuestion = () => {
        if (currentIndex > 0){
            let previousIndex = currentIndex - 1;
            props.socket.emit("start::question", props.individualStartQuestions?.[previousIndex]?.question);
            setCurrentIndex(previousIndex);
        }
    }

    const trueIndividualAnswer = () => {
        props.socket.emit("start::individual::true");
        nextIndividualQuestion();
    }

    const falseIndividualAnswer = () => {
        props.socket.emit("start::individual::false");
        nextIndividualQuestion();
    }

    const finishIndividual = () => {
        props.socket.emit("start::individual::finish");
    }

    const startCommon = () => {
        setCurrentIndex(-1);
        props.socket.emit("start::common::start");
    }

    const nextCommonQuestion = () => {
        if (currentIndex < props.commonStartQuestions.length - 1){
            let nextIndex = currentIndex + 1;
            props.socket.emit("start::question", props.commonStartQuestions?.[nextIndex]?.question);
            setCurrentIndex(nextIndex);
        }
    }

    const previousCommonQuestion = () => {
        if (currentIndex > 0){
            let previousIndex = currentIndex - 1;
            props.socket.emit("start::question", props.commonStartQuestions?.[previousIndex]?.question);
            setCurrentIndex(previousIndex);
        }
    }

    const trueCommonAnswer = () => {
        props.socket.emit("start::common::true");
        nextIndividualQuestion();
    }

    const falseCommonAnswer = () => {
        props.socket.emit("start::common::false");
        nextIndividualQuestion();
    }

    const resetCommonAnswer = () => {
        props.socket.emit("start::common::reset");
    }

    const finishCommon = () => {
        props.socket.emit("start::common::finish");
    }

    return <div>
        <button onClick={() => startIndividual()}>Bắt đầu khởi động riêng</button>
        <button onClick={() => startIndividualTurn(0)}>Thí sinh 1</button>
        <button onClick={() => startIndividualTurn(1)}>Thí sinh 2</button>
        <button onClick={() => startIndividualTurn(2)}>Thí sinh 3</button>
        <button onClick={() => startIndividualTurn(3)}>Thí sinh 4</button>
        <h1></h1>
        <button onClick={() => previousIndividualQuestion()}>Câu trước</button>
        <button onClick={() => nextIndividualQuestion()}>Câu tiếp theo</button>
        <button onClick={() => trueIndividualAnswer()}>Đúng</button>
        <button onClick={() => falseIndividualAnswer()}>Sai</button>
        <button onClick={() => finishIndividual()}>Kết thúc lượt thi</button>

        <h3>Câu hỏi: {question}</h3>
        <h1>Câu hỏi khởi động riêng</h1>
        <div>
            <table className="individual-start-questions-table">
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Lĩnh vực</th>
                </tr>
                </thead>
                <tbody>
                {props.individualStartQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>

        <h1></h1>
        <button onClick={() => startCommon()}>Bắt đầu khởi động chung</button>
        <button onClick={() => previousCommonQuestion()}>Câu trước</button>
        <button onClick={() => nextCommonQuestion()}>Câu tiếp theo</button>
        <button onClick={() => trueCommonAnswer()}>Đúng</button>
        <button onClick={() => falseCommonAnswer()}>Sai</button>
        <button onClick={() => resetCommonAnswer()}>Reset quyền trả lời</button>
        <button onClick={() => finishCommon()}>Kết thúc vòng thi</button>
        <h3>Câu hỏi: {question}</h3>
        <h1>Câu hỏi khởi động chung</h1>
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
                    <th>Lĩnh vực</th>
                </tr>
                </thead>
                <tbody>
                {props.commonStartQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    </div>
}