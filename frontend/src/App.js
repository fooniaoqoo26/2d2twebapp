import {useEffect, useState} from "react";
import Login from "./login/Login";
import Host from "./Host";
import SummaryPlayerPage from "./summary/SummaryPlayerPage";
import ObstaclePlayerPage from "./obstacle/ObstaclePlayerPage";
import AccelerationHostPage from "./acceleration/AccelerationHostPage";
import FinishPlayerPage from "./finish/FinishPlayerPage";
import StartPlayerPage from "./start/StartPlayerPage";
import AdditionHostPage from "./addition/AdditionHostPage";
import "./App.css";
import {audios} from "./common/component/AudioPreloader";

export default function App() {
    const [users, setUsers] = useState([]);
    const [socket, setSocket] = useState(null);
    const [round, setRound] = useState(1);
    const [isConnected, setIsConnected] = useState(false);
    const [isHost, setIsHost] = useState(false);
    const [time, setTime] = useState(0);

    useEffect(() => {
        if (socket) {

            socket.on("update_users", (userList) => {
                console.log(userList);
                setUsers(userList);
            });

            socket.on("round", (round) => {
                setRound(round);
                if (!isHost){
                    if (round === 2){
                        audios.startStart.play();
                    } else if (round === 3){
                        audios.obstacleStart.play();
                    }
                }
            });

            socket.on("count", (time) => {
                setTime(time);
            });

        }

        return () => {
            if (socket) {
                socket.off("update_users");
            }
        };
    }, [socket]);

    const renderView = () => {
        if (isConnected){
            if (isHost){
                return <Host users={users} socket={socket} round={round} setUsers={setUsers} time={time}/>
            } else {
                switch (round) {
                    case 1:
                        return <SummaryPlayerPage users={users} socket={socket} time={time}/>
                    case 2:
                        return <StartPlayerPage users={users} socket={socket} time={time}/>
                    case 3:
                        return <ObstaclePlayerPage users={users} socket={socket} time={time}/>
                    case 4:
                        return <AccelerationHostPage users={users} socket={socket} time={time}/>
                    case 5:
                        return <FinishPlayerPage users={users} socket={socket} time={time}/>
                    case 6:
                        return <AdditionHostPage users={users} socket={socket} time={time}/>
                }
            }
        } else {
            return <Login
                setSocket={setSocket}
                socket={socket}
                setIsHost={setIsHost}
                setIsConnected={setIsConnected}
                setUsers={setUsers}
            />;
        }
    }

    return (
        <div>
            {/*{*/}
            {/*    renderView()*/}
            {/*}*/}
            {!isConnected ? <Login
                setSocket={setSocket}
                socket={socket}
                setIsHost={setIsHost}
                setIsConnected={setIsConnected}
                setUsers={setUsers}
            /> : null}
            {isHost && isConnected ? <Host users={users} socket={socket} round={round} setUsers={setUsers} time={time}/> : null}
            {round === 2 && isConnected && !isHost ? <StartPlayerPage users={users} socket={socket} time={time}/> : null}
            {round === 3 && isConnected && !isHost ? <ObstaclePlayerPage users={users} socket={socket} time={time}/> : null}
        </div>
    );
}
