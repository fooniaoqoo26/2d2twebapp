export const audios = {
    startStart: new Audio("/audio/start_start.mp3"),
    startWrongAnswer: new Audio("/audio/start_wrong.mp3"),
    startRightAnswer: new Audio("/audio/start_right.mp3"),
    startAnswer: new Audio("/audio/start_answer.mp3"),
    startIndividualTurn: new Audio("/audio/start_individual_turn.mp3"),
    startOpenQuestion: new Audio("/audio/start_open_question.mp3"),
    startFinish: new Audio("/audio/start_finish.mp3"),
    obstacleStart: new Audio("/audio/obstacle_start.mp3"),
    obstacleChooseQuestion: new Audio("/audio/obstacle_choose_question.mp3"),
    obstacleShowQuestion: new Audio("/audio/obstacle_show_question.mp3"),
    obstacleAnswerTime: new Audio("/audio/obstacle_answer_time.mp3"),
    obstacleShowAnswer: new Audio("/audio/obstacle_show_answer.mp3"),
    obstacleRightAnswer: new Audio("/audio/obstacle_right_answer.mp3"),
    obstacleWrongAnswer: new Audio("/audio/start_wrong.mp3"),
    obstacleShowImage: new Audio("/audio/obstacle_show_image.mp3"),
    obstacleAnswer: new Audio("/audio/obstacle_answer.mp3"),
    obstacleRightAll: new Audio("/audio/obstacle_right_all.mp3"),
    accelerationStart: new Audio("/audio/acceleration_start.mp3"),
    accelerationShowQuestion: new Audio("/audio/acceleration_show_question.mp3"),
    acceleration10S: new Audio("/audio/acceleration_10s.mp3"),
    acceleration20S: new Audio("/audio/acceleration_20s.mp3"),
    acceleration30S: new Audio("/audio/acceleration_30s.mp3"),
    acceleration40S: new Audio("/audio/acceleration_40s.mp3"),
    accelerationShowAnswer: new Audio("/audio/acceleration_show_answer.mp3"),
    accelerationRightAnswer: new Audio("/audio/obstacle_right_answer.mp3"),
    accelerationWrongAnswer: new Audio("/audio/start_wrong.mp3"),
    summary: new Audio("/audio/summary.mp3"),
};

// preload toàn bộ
Object.values(audios).forEach(audio => {
    audio.preload = "auto";
    audio.load();
});