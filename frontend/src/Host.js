import {useEffect, useState} from "react";
import QuestionManagerPage from "./question_manager/QuestionManagerPage";
import StartHostPage from "./start/StartHostPage";
import ObstacleHostPage from "./obstacle/ObstacleHostPage";
import AccelerationHostPage from "./acceleration/AccelerationHostPage";
import FinishHostPage from "./finish/FinishHostPage";
import AdditionHostPage from "./addition/AdditionHostPage";
import SummaryHostPage from "./summary/SummaryHostPage";


export default function Host(props) {
    const [commonStartQuestions, setCommonStartQuestions] = useState([]);
    const [individualStartQuestions, setIndividualStartQuestions] = useState([]);
    const [obstacleQuestions, setObstacleQuestions] = useState([]);
    const [accelerationQuestions, setAccelerationQuestions] = useState([]);
    const [finishQuestions, setFinishQuestions] = useState([]);
    const [extraQuestions, setExtraQuestions] = useState([]);

    useEffect(() => {

        return () => {
        };
    }, []);

    const setRound = (round) => {
        props.socket?.emit("round", round);
        if (round === 3){
            props.socket.emit("obstacle::start", obstacleQuestions);
        }
    }

    const renderMainContent = () => {
        switch (props.round) {
            case 0:
                return (
                    <QuestionManagerPage
                        commonStartQuestions={commonStartQuestions}
                        setCommonStartQuestions={setCommonStartQuestions}
                        individualStartQuestions={individualStartQuestions}
                        setIndividualStartQuestions={setIndividualStartQuestions}
                        obstacleQuestions={obstacleQuestions}
                        setObstacleQuestions={setObstacleQuestions}
                        accelerationQuestions={accelerationQuestions}
                        setAccelerationQuestions={setAccelerationQuestions}
                        finishQuestions={finishQuestions}
                        setFinishQuestions={setFinishQuestions}
                        extraQuestions={extraQuestions}
                        setExtraQuestions={setExtraQuestions}
                    />
                );
            case 1:
                return (
                    <SummaryHostPage socket={props.socket}/>
                );
            case 2:
                return (
                    <StartHostPage commonStartQuestions={commonStartQuestions}
                                   individualStartQuestions={individualStartQuestions}
                                   time={props.time}
                    socket={props.socket} users={props.users}/>
                );
            case 3:
                return (
                    <ObstacleHostPage obstacleQuestions={obstacleQuestions}
                                      setObstacleQuestions={setObstacleQuestions}
                                      time={props.time}
                                      socket={props.socket} users={props.users}
                                      setUsers={props.setUsers}/>
                );
            case 4:
                return (
                    <AccelerationHostPage
                        time={props.time}
                        socket={props.socket} users={props.users}
                        setUsers={props.setUsers}
                        accelerationQuestions={accelerationQuestions}/>
                );
            case 5:
                return (
                    <FinishHostPage
                        time={props.time}
                        socket={props.socket} users={props.users}
                        setUsers={props.setUsers}
                        finishQuestions={finishQuestions}
                        setFinishQuestions={setFinishQuestions}/>
                );
            case 6:
                return (
                    <AdditionHostPage/>
                );

            default:
                return (
                    <div>Chọn phần thi</div>
                );
        }
    };

    const deleteUser = (index) => {
        let users = [...props.users];
        users.splice(index, 1);
        props.setUsers(users);
    }

    const onUserScoreChange = (e, index) => {
        let users = [...props.users];
        users[index].score = Number(e.target.value);
        props.setUsers(users);
    }

    const updateUser = () => {
        props.socket.emit("update_users", props.users);
    }

    return (
        <div className="host">
            <div className="sidebar">
                <button className="sidebar-item" onClick={() => setRound(0)}>Quản lý câu hỏi</button>
                <button className="sidebar-item" onClick={() => setRound(1)}>Tổng kết điểm</button>
                <button className="sidebar-item" onClick={() => setRound(2)}>Khởi động</button>
                <button className="sidebar-item" onClick={() => setRound(3)}>Vượt chướng ngại vật</button>
                <button className="sidebar-item" onClick={() => setRound(4)}>Tăng tốc</button>
                <button className="sidebar-item" onClick={() => setRound(5)}>Về đích</button>
                <button className="sidebar-item" onClick={() => setRound(6)}>Câu hỏi phụ</button>

                <h3>Danh sách thí sinh</h3>
                <div className="host-user-container">
                    <table>
                        <thead>
                        <tr>
                            <th>STT</th>
                            <th>Họ tên</th>
                            <th>Điểm</th>
                            <th>Trạng thái</th>
                            <th>ID</th>
                            <th>Thao tác</th>
                        </tr>
                        </thead>
                        <tbody>
                        {props.users.map((user, index) => (
                            <tr key={index} className={user.isAnswering ? "is-selecting" : ""}>
                                <td>{user.userIndex}</td>
                                <td>{user.username}</td>
                                <td>
                                    <input value={user.score} onChange={(e) => onUserScoreChange(e, index)}/>
                                </td>
                                <td>{user.status}</td>
                                <td>{user.id}</td>
                                <td>
                                    <button onClick={() => deleteUser(index)}>Xoá</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                </div>
                <button onClick={() => updateUser()}>Cập nhật</button>
            </div>
            <div className="content">
                {renderMainContent()}
            </div>
        </div>
    );
}