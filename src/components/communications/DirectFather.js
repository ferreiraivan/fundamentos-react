import React from "react";
import DirectChild from "./DirectChild";

export default props => {

    return (
        <div>
            <DirectChild name='Adão' age={215211} nerd={true} />
            <DirectChild name='Noé' age={8541} nerd={true} />
            <DirectChild name='Annita' age={26} nerd={false} />
        </div>
    )
}