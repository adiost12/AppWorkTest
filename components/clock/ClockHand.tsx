import React from "react";
import {View, StyleSheet} from "react-native";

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

        <View style={[styles.clockHand, {
            width: width,
            height: length,
            backgroundColor: color,
            top: clockRadius - length - 5,
            transform: [
                {rotate: `${angle}deg`},
            ],
            borderRadius: width / 2,
        }]}/>
    );
}

export default ClockHand;

const styles = StyleSheet.create({
    clockHand: {
        position: 'absolute',
        transformOrigin: 'bottom center',
    }
})