import {useEffect, useState} from "react";

export default function QuestionManagerPage(props) {

    useEffect(() => {

        return () => {

        };
    }, []);

    const [file, setFile] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return alert("Chọn file Excel trước!");

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("http://localhost:8888/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            props.setCommonStartQuestions(data.commonStartQuestions);
            props.setIndividualStartQuestions(data.individualStartQuestions);
            props.setObstacleQuestions(data.obstacleQuestions);
            props.setAccelerationQuestions(data.accelerationQuestions);
            props.setFinishQuestions(data.finishQuestions);
            props.setExtraQuestions(data.extraQuestions);
            console.log(data);
        } catch (err) {
            console.error(err);
        }
    };


    return <div>
        <input type="file" accept=".xlsx,.xls" onChange={handleFileChange}/>
        <button onClick={handleUpload}>Upload Excel</button>
        <h1>Câu hỏi khởi động riêng</h1>
        <div>
            <table className="individual-start-questions-table">
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Lĩnh vực</th>
                </tr>
                </thead>
                <tbody>
                {props.commonStartQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
        <h1>Câu hỏi khởi động chung</h1>
        <div>
            <table>
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Lĩnh vực</th>
                </tr>
                </thead>
                <tbody>
                {props.individualStartQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
        <h1>Câu hỏi vượt chướng ngại vật</h1>
        <div>
            <table>
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Lĩnh vực</th>
                </tr>
                </thead>
                <tbody>
                {props.obstacleQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
        <h1>Câu hỏi tăng tốc</h1>
        <div>
            <table>
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Lĩnh vực</th>
                </tr>
                </thead>
                <tbody>
                {props.accelerationQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
        <h1>Câu hỏi về đích</h1>
        <div>
            <table className="individual-start-questions-table">
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Câu hỏi</th>
                    <th>Đáp án</th>
                    <th>Hình ảnh</th>
                    <th>Âm thanh</th>
                    <th>Video</th>
                    <th>Lĩnh vực</th>
                    <th>Điểm</th>
                </tr>
                </thead>
                <tbody>
                {props.finishQuestions.map((question, index) => (
                    <tr key={index}>
                        <td>{question.index}</td>
                        <td>{question.question}</td>
                        <td>{question.answer}</td>
                        <td>{question.image}</td>
                        <td>{question.audio}</td>
                        <td>{question.video}</td>
                        <td>{question.category}</td>
                        <td>{question.score}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    </div>
}