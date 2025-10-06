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
    finishStart: new Audio("/audio/finish_start.mp3"),
    finishIndividualStart: new Audio("/audio/finish_individual_start.mp3"),
    finishChoosePackage: new Audio("/audio/finish_choose_package.mp3"),
    finishChoosePackageDone: new Audio("/audio/finish_choose_package_done.mp3"),
    finishHopefulStar: new Audio("/audio/finish_hopeful_star.mp3"),
    finish5S: new Audio("/audio/finish_5s.mp3"),
    finish15SThinking: new Audio("/audio/finish_15s_thinking.mp3"),
    finish20SThinking: new Audio("/audio/finish_20s_thinking.mp3"),
    finish20SPracticing: new Audio("/audio/finish_20s_practicing.mp3"),
    finish30SPracticing: new Audio("/audio/finish_30s_practicing.mp3"),
    finish40SPracticing: new Audio("/audio/finish_40s_practicing.mp3"),
    finish60SPracticing: new Audio("/audio/finish_60s_practicing.mp3"),
    finishWrongAnswer: new Audio("/audio/finish_wrong_answer.mp3"),
    finishRightAnswer: new Audio("/audio/finish_right_answer.mp3"),
    finishAnswer: new Audio("/audio/finish_answer.mp3"),
    finishIndividualFinish: new Audio("/audio/finish_individual_finish.mp3"),
    summary: new Audio("/audio/summary.mp3"),
};

// preload toàn bộ
export async function convertAudioToObjectUrl() {
    for (const [key, audio] of Object.entries(audios)){
        const res = await fetch(audio.src);
        const blob = await res.blob();
        audio.src = URL.createObjectURL(blob);
        await audio.load();
    }
}