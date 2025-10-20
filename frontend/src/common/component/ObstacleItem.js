import {useEffect, useState} from "react";
import '../../obstacle/ObstaclePlayerPage.css';
export default function ObstacleItem(props) {

    useEffect(() => {
        console.log(props.question);

        return () => {

        };
    }, [props.question]);

    const getObstacleCircle = (character, index) => {
        if (props.question.isRight){
            return <div key={index} className={"obstacle-circle"}>{character}</div>
        } else {
            if (props.question.isSelecting){
                return <div key={index} className={"obstacle-circle is-selecting"}></div>
            } else {
                if (props.question.isSelected){
                    return <div key={index} className={"obstacle-circle obstacle-circle-wrong"}/>
                } else {
                    return <div key={index} className={"obstacle-circle"}/>
                }
            }
        }
    }

    return <div className="obstacle-circle-row">
        {props.question?.answer?.replace(/\s/g, "").split("").map((i, index) => getObstacleCircle(i, index))}
    </div>
}