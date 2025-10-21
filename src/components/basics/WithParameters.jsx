// O arquivo pode ser .js ou .jsx, para o react tanto faz... A unica diferença é que o arquivo na extensão .jsx a IDE
// auxilia o desenvolvimento com auto completes

import React from 'react'

// Função (Componente) construida fazendo a leitura dos parametros (propriedades do componente) de maneira explicita como leitura de um objeto
// export default function WithParameters(props) {
//     const status = props.score >= 7 ? 'Approved' : 'Not Approved'
//
//     return (
//         <div>
//             <h2>{props.title}</h2>
//             <p>
//                 <strong>{props.student} </strong>
//                 has score
//                 <strong> {props.score} </strong>
//                 and has been
//                 <strong> {status}</strong>
//             </p>
//         </div>
//     )
// }
// Função (Componente) construida fazendo a leitura dos parametros (ou propriedades do componente) atraves de DESESTRUTURAÇÃO dos parametros (ou propriedades do componente)
export default function WithParameters(props) {

    const {
        title,
        student,
        score
    } = props
    const status = score >= 7 ? 'Approved' : 'Not Approved'
    // PROPRIEDADES de um componente SEMPRE são somente leitura e NÃO podem ser ALTERADOS em sua fonte ORIGINAL. EX: score = Math.ceil(score) NÃO funcionaria.
    const roundedScore = Math.ceil(score)

    return (
        <div>
            <h2>{title}</h2>
            <p>
                <strong>{student} </strong>
                has score
                <strong> {roundedScore} </strong>
                and has been
                <strong> {status}</strong>
            </p>
        </div>
    )
}