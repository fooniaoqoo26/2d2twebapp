import {useEffect} from "react";
import { audios } from "./AudioPreloader";

export default function SplashPage(props) {

    useEffect(() => {

        return () => {

        };
    }, []);

    return (
        <div className="page splash-page">
            <img className="splash-logo" src={"images/logo.png"} alt=""/>
            <div className="splash-title">{props.title}</div>
        </div>
    );
}