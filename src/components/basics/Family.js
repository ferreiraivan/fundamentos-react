import React, {cloneElement} from 'react'
import FamilyMembers from "./FamilyMembers";

/*
Passando propriedade de componente pai para filhos (Family é invocado em App.js passando o parametro pela 1 vez
o spread (...props) leva tanto a chave quanto valor do parametro e nao precisa identificar ao passar.
    */
// export default props => {
//     return (
//         <div>
//             <FamilyMembers
//                 name="Pedro"
//                 lastName={props.lastName}
//             />
//             <FamilyMembers
//                 name="Ana"
//                 {...props}
//             />
//             <FamilyMembers
//                 name="Gustavo"
//                 lastName="Silva"
//             />
//         </div>
//     )
// }

/*
CHILDREN é uma propriedade (parametro) que faz parte do REACT com a responsabilidade de renderizar outro componente
(e APENAS os seus parametros) passado como filho

cloneElement(props.children, props) renderiza de maneira clonada o componente filho (e TODAS suas propriedades) e tbm
permite passar as props do proprio componente pai, no caso, do Family. OBS.: FUNCIONA PARA APENAS 1 COMPONENTE FILHO
*/
// export default props => {
//     return (
//         <div>
//             {cloneElement(props.children, props)}
//             {/*{props.children}*/}
//         </div>
//     )
// }

/*
React.Children.map() renderiza de maneira clonada o componente filho (e TODAS suas propriedades) e tbm
permite passar as props do proprio componente pai, no caso, do Family. OBS.: FUNCIONA QND HA + 1 COMPONENTE FILHO
*/
// export default props => {
//     return (
//         <div>
//             {React.Children.map(props.children, child => {
//                 return cloneElement(child, props)
//             })}
//             {/*{cloneElement(props.children, props)}*/}
//             {/*{props.children}*/}
//         </div>
//     )
// }

/*
Pode-se rodar o map diretamente em cima de um objeto
Deve-se passar props em spread dentro de objeto e criar novo parametro/propriedade do pai, chamado KEY com o indice
obtido atraves do map, para evitar alerta de que cada componente filho deve ter uma chave unica
*/
export default props => {
    return (
        <div>
            {props.children.map((child, i) => {
                return cloneElement(child, {...props, key: i})
            })}
            {/*{cloneElement(props.children, props)}*/}
            {/*{props.children}*/}
        </div>
    )
}