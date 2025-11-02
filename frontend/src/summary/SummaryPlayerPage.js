import {useEffect} from "react";
import "./SummaryPlayerPage.css";
import {audios} from "../common/component/AudioPreloader";
export default function SummaryPlayerPage(props) {

    useEffect(() => {
        props.socket.on("summary", () => {
            audios.summary.play();
        })

        return () => {
        };
    }, []);

    return (
        <div className="page">
            <div className="user-id">ID: {props.socket.id}</div>
            <img className="logo" src={"images/logo.png"} alt=""/>
            <div className="summary-user-container">
                {props.users.map((user, index) => (
                    <div key={index} className="user">
                        <img
                            src={(window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? "http://" + window.location.hostname + ":8080" : "") + "/uploads/" + user.avatar}
                            alt="user" width="480"/>
                        <h2>{user.username}</h2>
                        <h1>{user.score}</h1>
                    </div>
                ))}

            </div>
        </div>
    );
}