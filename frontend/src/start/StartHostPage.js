import {useEffect, useState} from "react";

export default function StartHostPage(props) {

    const [currentIndex, setCurrentIndex] = useState(-1);
    const [currentUserIndex, setCurrentUserIndex] = useState(-1);

    useEffect(() => {

        return () => {

        };
    }, [props.socket]);

    const startIndividual = () => {
        setCurrentIndex(-1);
        props.socket.emit("start::individual::start");
    }

    const startIndividualTurn = (index) => {
        props.socket.emit("start::individual::turn", props.users?.[index]?.id);
        setCurrentIndex(index * 6 - 1);
        setCurrentUserIndex(index);
    }

    const nextIndividualQuestion = () => {
        if (currentIndex < currentUserIndex * 6 + 5){
            let nextIndex = currentIndex + 1;
            props.socket.emit("start::question", props.individualStartQuestions?.[nextIndex]?.question);
            props.socket.emit("start::show_answer", props.individualStartQuestions?.[nextIndex]?.answer);
            setCurrentIndex(nextIndex);
        }
    }

    const previousIndividualQuestion = () => {
        if (currentIndex > 0){
            let previousIndex = currentIndex - 1;
            props.socket.emit("start::question", props.individualStartQuestions?.[previousIndex]?.question);
            props.socket.emit("start::show_answer", props.individualStartQuestions?.[previousIndex]?.answer);
            setCurrentIndex(previousIndex);
        }
    }

    const startAnswerTime = () => {
        props.socket.emit("start_count", 5);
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
            props.socket.emit("start::show_answer", props.commonStartQuestions?.[nextIndex]?.answer);
            setCurrentIndex(nextIndex);
        }
    }

    const previousCommonQuestion = () => {
        if (currentIndex > 0){
            let previousIndex = currentIndex - 1;
            props.socket.emit("start::question", props.commonStartQuestions?.[previousIndex]?.question);
            props.socket.emit("start::show_answer", props.commonStartQuestions?.[previousIndex]?.answer);
            setCurrentIndex(previousIndex);
        }
    }

    const trueCommonAnswer = () => {
        props.socket.emit("start::common::true");
        nextCommonQuestion();
    }

    const falseCommonAnswer = () => {
        props.socket.emit("start::common::false");
        nextCommonQuestion();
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
        <button onClick={() => startAnswerTime()}>5s trả lời</button>
        <button onClick={() => trueIndividualAnswer()}>Đúng</button>
        <button onClick={() => falseIndividualAnswer()}>Sai</button>
        <button onClick={() => finishIndividual()}>Kết thúc lượt thi</button>

        <h3>Câu hỏi: {props.individualStartQuestions?.[currentIndex]?.question}</h3>
        <h3>Đáp án: {props.individualStartQuestions?.[currentIndex]?.answer}</h3>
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
        <button onClick={() => startAnswerTime()}>5s trả lời</button>
        <button onClick={() => trueCommonAnswer()}>Đúng</button>
        <button onClick={() => falseCommonAnswer()}>Sai</button>
        <button onClick={() => resetCommonAnswer()}>Reset quyền trả lời</button>
        <button onClick={() => finishCommon()}>Kết thúc vòng thi</button>
        <h3>Câu hỏi: {props.commonStartQuestions?.[currentIndex]?.question}</h3>
        <h3>Đáp án: {props.commonStartQuestions?.[currentIndex]?.answer}</h3>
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