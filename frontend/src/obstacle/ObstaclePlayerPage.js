import {useEffect, useState} from "react";
import ObstacleItem from "../common/component/ObstacleItem";
import { audios } from "../common/component/AudioPreloader";
import UserAnswer from "../common/component/UsersAnswer";

export default function ObstaclePlayerPage(props) {

    const [obstacleQuestions, setObstacleQuestions] = useState([]);
    const [answer, setAnswer] = useState("");
    const [isShowAnswer, setIsShowAnswer] = useState(false);
    const [isShowQuestion, setIsShowQuestion] = useState(false);

    useEffect(() => {

        props.socket.on("obstacle::start", (question) => {
            setObstacleQuestions(question);
        })

        props.socket.on("obstacle::question", (questions) => {
            setObstacleQuestions(questions);
            setIsShowQuestion(false);
            audios.obstacleChooseQuestion.play();
            audios.obstacleChooseQuestion.onended = () => {
                setIsShowQuestion(true);
                audios.obstacleShowQuestion.play();
            }
        });

        props.socket.on("obstacle::answer_time", () => {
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
            console.log(data);
        });

        props.socket.on("obstacle::answer_obstacle", () => {
           audios.obstacleAnswer.play();
        });

        props.socket.on("obstacle::right_answer_obstacle", () => {
            audios.obstacleRightAll.play();
        });

        props.socket.on("obstacle::update_obstacle", (data) => {
            setObstacleQuestions(data);
        })

        return () => {

        };
    }, [props.socket]);

    const getCurrentQuestion = () => {
        let selectingQuestion = obstacleQuestions?.filter((i) => i.isSelecting === true)?.[0];
        if (selectingQuestion && isShowQuestion){
            return <h3>{selectingQuestion.question}</h3>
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
        }
    }

    return isShowAnswer
        ? <UserAnswer users={props.users} socket={props.socket}/>
        : <div>
        <h1>{props.time}</h1>
            <div className="obstacle-image-container">
                <img
                    className="obstacle-image"
                    src="https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630"/>
                {obstacleQuestions?.[0]?.isRight ? null : <h3 className="obstacle-quarter-1">1</h3>}
                {obstacleQuestions?.[1]?.isRight ? null : <h3 className="obstacle-quarter-2">2</h3>}
                {obstacleQuestions?.[2]?.isRight ? null : <h3 className="obstacle-quarter-3">3</h3>}
                {obstacleQuestions?.[3]?.isRight ? null : <h3 className="obstacle-quarter-4">4</h3>}
                {obstacleQuestions?.[4]?.isRight ? null : <h3 className="obstacle-quarter-center"></h3>}
            </div>
            {obstacleQuestions?.[5]?.isRight
                ? <h1>Chướng ngại vật: {obstacleQuestions?.[5]?.answer}</h1>
                : <h1>Chướng ngại vật có {obstacleQuestions?.[5]?.answer?.replace(/\s/g, "")?.length} chữ cái</h1>}
            <ObstacleItem question={obstacleQuestions?.[0]}/>
            <ObstacleItem question={obstacleQuestions?.[1]}/>
        <ObstacleItem question={obstacleQuestions?.[2]}/>
        <ObstacleItem question={obstacleQuestions?.[3]}/>
        {getCurrentQuestion()}
        <input value={answer}
               onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => onAnswerKeyDown(e)}/>
        <button onClick={() => answerObstacle()}>Trả lời CNV</button>
        <div className="user-container">
            <table>
                <thead>
                <tr>
                    <th>Họ tên</th>
                    <th>Điểm</th>
                    <th>Câu trả lời</th>
                    <th>Thời gian</th>
                    <th>Thứ tự</th>
                </tr>
                </thead>
                <tbody>
                {props.users.map((user, index) => (
                    <tr key={index} className={user.isAnswering ? "is-selecting" : ""}>
                        <td>{user.username}</td>
                        <td>{user.score}</td>
                        <td>{user.id === props.socket.id ? user.answer : ""}</td>
                        <td>{user.id === props.socket.id ? user.answerTime : ""}</td>
                        <td>{user.isAnswering ? user.answerIndex : ""}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    </div>
}