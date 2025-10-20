import {useEffect, useState} from "react";

export default function QuestionManagerPage(props) {

    useEffect(() => {

        return () => {

        };
    }, []);

    const [excelFile, setExcelFile] = useState(null);
    const [mediaFiles, setMediaFiles] = useState([]);

    const handleExcelFileChange = (e) => {
        setExcelFile(e.target.files[0]);
    };

    const handleMediaFilesChange = (e) => {
        setMediaFiles(e.target.files);
    };

    const handleUploadExcel = async () => {
        if (!excelFile) return alert("Chọn file Excel trước!");

        const formData = new FormData();
        formData.append("file", excelFile);

        try {
            const res = await fetch((window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/api/upload", {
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

    const handleUploadMedia = async () => {
        if (mediaFiles.length === 0) return alert("Chọn ít nhất 1 file!");

        const formData = new FormData();
        for (let i = 0; i < mediaFiles.length; i++) {
            formData.append("files", mediaFiles[i]);
        }

        try {
            const res = await fetch((window.location.hostname === "localhost" ? "http://localhost:8080" : "") + "/api/upload-media", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            console.log(data);
            alert("Upload thành công!");
        } catch (err) {
            console.error(err);
            alert("Upload thất bại!");
        }
    };

    return <div>
        <input
            type="file"
            multiple
            onChange={handleMediaFilesChange}
            accept="image/*,video/*"
        />
        <button onClick={handleUploadMedia}>Upload media</button>
        <h1></h1>
        <input type="file" accept=".xlsx,.xls" onChange={handleExcelFileChange}/>
        <button onClick={handleUploadExcel}>Upload Excel</button>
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
        <h1>Câu hỏi khởi động chung</h1>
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
        <h1>Câu hỏi vượt chướng ngại vật</h1>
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
                    <th>Hình ảnh đáp án</th>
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
                        <td>{question.answerImage}</td>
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