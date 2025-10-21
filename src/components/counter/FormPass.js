import React from 'react';

export default props => {
    return (
        <div>
            <label htmlFor="passoInput">Passo: </label>
            <input
                id="passoInput"
                type="number"
                value={props.pass}
                onChange={e => props.passDefining(+e.target.value)}
            />
        </div>
    )
}
