import {useEffect} from "react";

export default function SummaryHostPage(props) {

    useEffect(() => {

        return () => {
        };
    }, []);

    const summary = () => {
        props.socket.emit("summary");
    }

    return (
        <div>
            <button onClick={() => summary()}>Tổng kết điểm</button>
        </div>
    );
}