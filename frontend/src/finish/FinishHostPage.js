import {useEffect, useState} from "react";

export default function FinishHostPage(props) {
    const [currentRound, setCurrentRound] = useState(0);

    useEffect(() => {
        if (props.socket) {
            props.socket.on("round", (round) => {
                setCurrentRound(round);
            });
        }

        return () => {
            if (props.socket) {
                props.socket.off("round");
            }
        };
    }, [props.socket]);

    const setRound = (round) => {
        props.socket?.emit("round", round);
        setCurrentRound(round);
    }

    return (
        <div></div>
    );
}