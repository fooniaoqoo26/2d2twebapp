import {useEffect, useState} from "react";
import Login from "./login/Login";
import Host from "./Host";
import SummaryPlayerPage from "./summary/SummaryPlayerPage";
import ObstaclePlayerPage from "./obstacle/ObstaclePlayerPage";
import {convertAudioToObjectUrl} from "./common/component/AudioPreloader";
import FinishPlayerPage from "./finish/FinishPlayerPage";
import StartPlayerPage from "./start/StartPlayerPage";
import AdditionHostPage from "./addition/AdditionHostPage";
import "./App.css";
import {audios} from "./common/component/AudioPreloader";
import AccelerationPlayerPage from "./acceleration/AccelerationPlayerPage";
import SplashPage from "./common/component/SplashPage";
import {c} from "react/compiler-runtime";

export default function App() {
    const [users, setUsers] = useState([]);
    const [socket, setSocket] = useState(null);
    const [round, setRound] = useState(1);
    const [isConnected, setIsConnected] = useState(false);
    const [isHost, setIsHost] = useState(false);
    const [isViewer, setIsViewer] = useState(false);
    const [isMC, setIsMC] = useState(false);
    const [time, setTime] = useState(0);
    const [isAudiosLoaded, setIsAudiosLoaded] = useState(false);
    const [isShowSplash, setIsShowSplash] = useState(false);
    const [userIndex, setUserIndex] = useState("");

    useEffect(() => {
        if (!isAudiosLoaded) {
            loadAllAudios();
        }
        if (socket) {

            socket.on("update_users", (userList) => {
                console.log(userList);
                userList.sort((a, b) => a.userIndex - b.userIndex);
                setUsers(userList);
            });

            socket.on("round", (round) => {
                setRound(round);
                if (!isHost) {
                    if (round !== 1){
                        setIsShowSplash(true);
                    }
                    if (round === 2) {
                        audios.startStart.play();
                        audios.startStart.onended = () => {
                            setIsShowSplash(false);
                        }
                    } else if (round === 3) {
                        audios.obstacleStart.play();
                        audios.obstacleStart.onended = () => {
                            setIsShowSplash(false);
                        }
                    } else if (round === 4) {
                        audios.accelerationStart.play();
                        audios.accelerationStart.onended = () => {
                            setIsShowSplash(false);
                        }
                    } else if (round === 5) {
                        audios.finishStart.play();
                        audios.finishStart.onended = () => {
                            setIsShowSplash(false);
                        }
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
        if (isConnected) {
            if (isHost) {
                return <Host users={users} socket={socket} round={round} setUsers={setUsers} time={time}/>
            } else {
                if (isShowSplash) {
                    switch (round) {
                        case 2:
                            return <SplashPage title={"KHỞI ĐỘNG"}/>;
                        case 3:
                            return <SplashPage title={"VƯỢT CHƯỚNG NGẠI VẬT"}/>;
                        case 4:
                            return <SplashPage title={"TĂNG TỐC"}/>;
                        case 5:
                            return <SplashPage title={"VỀ ĐÍCH"}/>;
                    }
                } else {
                    switch (round) {
                        case 1:
                            return <SummaryPlayerPage users={users} socket={socket} time={time}/>
                        case 2:
                            return <StartPlayerPage users={users} socket={socket} time={time} isViewer={isViewer} isMC={isMC}/>
                        case 3:
                            return <ObstaclePlayerPage users={users} socket={socket} time={time} isViewer={isViewer}
                                                       round={round}/>
                        case 4:
                            return <AccelerationPlayerPage users={users} socket={socket} time={time} isViewer={isViewer} round={round}/>
                        case 5:
                            return <FinishPlayerPage users={users} socket={socket} time={time} isViewer={isViewer} isMC={isMC}/>
                        case 6:
                            return <AdditionHostPage users={users} socket={socket} time={time}/>
                    }
                }

            }
        } else {
            if (isAudiosLoaded) {
                return <Login
                    setSocket={setSocket}
                    socket={socket}
                    setIsHost={setIsHost}
                    setIsConnected={setIsConnected}
                    setUsers={setUsers}
                    isViewer={isViewer}
                    setIsViewer={setIsViewer}
                    setRound={setRound}
                    userIndex={userIndex}
                    setUserIndex={setUserIndex}
                    setIsMC={setIsMC}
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
