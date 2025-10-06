import {useEffect, useState} from "react";
import Login from "./login/Login";
import Host from "./Host";
import SummaryPlayerPage from "./summary/SummaryPlayerPage";
import ObstaclePlayerPage from "./obstacle/ObstaclePlayerPage";
import { convertAudioToObjectUrl } from "./common/component/AudioPreloader";
import FinishPlayerPage from "./finish/FinishPlayerPage";
import StartPlayerPage from "./start/StartPlayerPage";
import AdditionHostPage from "./addition/AdditionHostPage";
import "./App.css";
import {audios} from "./common/component/AudioPreloader";
import AccelerationPlayerPage from "./acceleration/AccelerationPlayerPage";

export default function App() {
    const [users, setUsers] = useState([]);
    const [socket, setSocket] = useState(null);
    const [round, setRound] = useState(1);
    const [isConnected, setIsConnected] = useState(false);
    const [isHost, setIsHost] = useState(false);
    const [time, setTime] = useState(0);
    const [isAudiosLoaded, setIsAudiosLoaded] = useState(false);

    useEffect(() => {
        if (!isAudiosLoaded) {
            loadAllAudios();
        }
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
                    } else if (round === 4){
                        audios.accelerationStart.play();
                    } else if (round === 5){
                        audios.finishStart.play();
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

    async function loadAllAudios() {
        try {
            await convertAudioToObjectUrl();
            console.log("✅ All audios loaded");
        } catch (e) {
            console.error("❌ Error loading audios:", e);
        } finally {
            setIsAudiosLoaded(true);
        }
    }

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
                        return <AccelerationPlayerPage users={users} socket={socket} time={time}/>
                    case 5:
                        return <FinishPlayerPage users={users} socket={socket} time={time}/>
                    case 6:
                        return <AdditionHostPage users={users} socket={socket} time={time}/>
                }
            }
        } else {
            if (isAudiosLoaded){
                return <Login
                    setSocket={setSocket}
                    socket={socket}
                    setIsHost={setIsHost}
                    setIsConnected={setIsConnected}
                    setUsers={setUsers}
                />;
            }
        }
    }

    return (
        <div>
            {
                renderView()
            }
        </div>
    );
}
