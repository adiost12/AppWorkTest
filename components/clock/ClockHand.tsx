import React from "react";
import {View} from "react-native";

type ClockHandProps = {
    angle: number;
    length: number;
    width: number;
    color: string;
    clockRadius: number;
};

function ClockHand({angle, length, width, color, clockRadius}: ClockHandProps) {
    // const offset = clockRadius * 0.2;
    return (

        <View style={{
            position: 'absolute',
            width: width,
            height: length,
            backgroundColor: color,
            top: clockRadius - length - 5,
            transform: [
                {rotate: `${angle}deg`},
            ],
            borderRadius: width / 2,
            transformOrigin: 'bottom center',
        }}/>
    );
}

export default ClockHand;