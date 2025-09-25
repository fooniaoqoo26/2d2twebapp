import {useEffect, useState} from "react";
import UserAnswer from "../common/component/UsersAnswer";
import {audios} from "../common/component/AudioPreloader";

export default function AccelerationPlayerPage(props) {

    const [isShowAnswer, setIsShowAnswer] = useState(false);
    useEffect(() => {

        props.socket.on("acceleration::show_answers", () => {
            setIsShowAnswer(true);
        });

        props.socket.on("acceleration::hide_answers", () => {
            setIsShowAnswer(false);
        });

        return () => {

        };
    }, [props.socket]);

    return isShowAnswer
        ? <UserAnswer users={props.users} socket={props.socket}/> :
        <div>
            <h1>Tăng tốc</h1>
        </div>
}