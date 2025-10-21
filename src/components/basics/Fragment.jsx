// O arquivo pode ser .js ou .jsx, para o react tanto faz... A unica diferença é que o arquivo na extensão .jsx a IDE
// auxilia o desenvolvimento com auto completes

import React from 'react'
export default function Fragment(props) {
    // ELEMENTOS adjacentes SEMPRE devem estar envolvidos por uma tag (ex> envolvidos em uma div).
    // caso seja necessario ter elementos sem estarem envolvidos, DEVE SE colocar os elementos dentro de um REACT.FRAGMENT

    // Caso de FALHA
    // return (
    //     <h2>Fragment</h2>
    //     <p>Take care with this error!!</p>
    // )

    // Caso de SUCESSO (OBS.: Pode ser reduzida a syntaxe para <></>, porem assim não é aceito parametros)
    return (
        <React.Fragment>
            <h2>Fragment</h2>
            <p>Take care with this error!!</p>
        </React.Fragment>
    )
}