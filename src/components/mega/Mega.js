import React from "react";

// function numberGenerating() {
//     const max = 60
//     let lotteryNumbers = []
//
//     for (let i = 0; i < 6; i++) {
//         const randomValue = Math.floor(Math.random() * max)
//         lotteryNumbers.push(randomValue)
//     }
//
//     return lotteryNumbers.sort((a, b) => a - b)
// }

function generateNonIncludedNumber(min, max, array) {
    const randomValue = Math.floor(Math.random() * (max - min) + min)
    console.log(typeof array)

    return array.includes(randomValue) ? generateNonIncludedNumber(min, max, array) : randomValue
}

function numberGeneratingTwo(qty) {
    const nums = Array(qty)
        .fill(0)
        .reduce((acc) => {
            const newNumber = generateNonIncludedNumber(1, 60, acc)
            console.log([...acc, newNumber])

            return [...acc, newNumber]
        }, [])
        .sort((a, b) => a - b)

    console.log('nums', nums)

    return nums
}

export default props => {
    const [sequence, setSequence] = React.useState(['Make Your Choice'])
    const [qty, setQty] = React.useState(props.qty || 6)

    console.log('sequence', sequence)

    function handleOnChange(e) {
        console.log('e.target.value', e.target.value)

        console.log(typeof +e.target.value)
        console.log(e.target.value)
        console.log(Number(e.target.value))
        setQty(e.target.value)
    }

    function setLotterySequence(sequence) {
        setSequence(sequence);
    }

    return (
        <div>
            <h2>Mega</h2>
            <h3>{sequence.join(' ')}</h3>
            <div>
                <label> Number Quantity </label>
                <input type="number" value={qty} onChange={handleOnChange} />
            </div>
            <button onClick={_ => setLotterySequence(numberGeneratingTwo(qty))}>
                Generate
            </button>
        </div>
    )
}
