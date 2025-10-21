import React from 'react';

export default props => {

    const [value, setValue] = React.useState('Init');
    function handleOnChange(e) {
        setValue(e.target.value);
    }

    return (
        <div>
            <input onChange={handleOnChange} value={value} />
            <input value={value} readOnly={true} />
            <input value={undefined} />
        </div>
    )
}
