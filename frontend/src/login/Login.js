import {useEffect, useState} from "react";
import {io} from "socket.io-client";

export default function Login(props) {
    const [ip, setIp] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIp(window.location.hostname);
        return () => {
        };
    }, []);

    const login = () => {
        setIsLoading(true);
        if (!username.trim()) {
            setIsLoading(false);
            alert("Nhập username");
            return;
        }
        if (username !== 'host' && username !== 'viewer' && username !== 'mc') {
            if (!props.userIndex.trim()){
                setIsLoading(false);
                alert("Nhập STT");
                return;
            } else {
                if (Number(props.userIndex) < 1 || Number(props.userIndex) > 4) {
                    alert("STT không hợp lệ");
                }
            }
        }


        const socket = io(
            window.location.hostname === "localhost" || window.location.hostname.startsWith("1") ? window.location.hostname + ":8080" : "",
            {
                transports: ["websocket"],
                auth: {
                    username: username,
                    password: password
                }
            });

        // Khi kết nối thành công
        socket.on("connect", () => {
            setIsLoading(false);
            props.setSocket(socket);
            props.setIsConnected(true);
            if (username === "host") {
                props.setIsHost(true);
            }
            if (username === "viewer") {
                props.setIsViewer(true);
            }
            if (username === "mc") {
                props.setIsMC(true);
            }
            socket.emit("join", username, props.userIndex);
        });

        socket.on("update_users", (users) => {
            props.setUsers(users);
        });

        socket.on("reconnect", () => {
            socket.emit("join", username, props.userIndex);
        })

        socket.on("reconnect_successfully", (currentRound) => {
            console.log(currentRound);
            props.setRound(currentRound);
        });

        socket.on("connect_error", (err) => {
            setIsLoading(false);
            console.error("Connection error: " + err.message);
        });

        socket.io.on("timeout", () => {
            setIsLoading(false);
            console.error("Connection timed out");
        });

        socket.io.on("reconnect_failed", () => {
            console.error("Reconnection failed");
        });
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isLoading) {
            login();
        }
    }

    const onUserIndexChange = (e) => {
        if (!isNaN(e.target.value)) {
            props.setUserIndex(e.target.value);
        }
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Nhập địa chỉ IP"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e)}
            />
            <input
                type="text"
                placeholder="Nhập tên của bạn"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e)}
            />

            <input
                type="password"
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e)}
            />
            <input
                type="text"
                placeholder="Nhập STT của bạn"
                value={props.userIndex}
                onChange={(e) => onUserIndexChange(e)}
                onKeyDown={(e) => handleKeyPress(e)}
            />
            <button
                disabled={isLoading}
                onClick={() => login()}>{isLoading ? "Loading..." : "Tham gia"}
            </button>
        </div>


    );
}