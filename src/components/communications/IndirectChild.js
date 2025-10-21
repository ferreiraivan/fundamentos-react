import React from "react";

export default props => {
    const maxAge = 70
    const minAge = 50
    const ageGenerator = () => parseInt(Math.random() * (maxAge - minAge)) + minAge;
    const boolGenerator = () => Math.random() > 0.5;

    return (
        <div>
            <div>Filho</div>
            <button onClick={_ => props.whenClick('Joshua', ageGenerator, boolGenerator)}>
                Provide-me infos
            </button>
        </div>
    )
}
