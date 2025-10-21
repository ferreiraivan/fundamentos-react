// O arquivo pode ser .js ou .jsx, para o react tanto faz... A unica diferença é que o arquivo na extensão .jsx a IDE
// auxilia o desenvolvimento com auto completes

import React from 'react'
export default function Random(props) {
    const {
        min,
        max
    } = props

    const randomValue = Math.floor(Math.random() * (max - min)) + min
    return (
        <div>
            <h2>Random Value</h2>
            <p>
                <strong>Min Value: {min}</strong>
            </p>
            <p>
                <strong>Max Value: {max}</strong>
            </p>
            <p>
                <strong>Chose Value: {randomValue}</strong>
            </p>
        </div>
    )
}