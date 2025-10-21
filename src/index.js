import './index.css'
// import ReactDOM from 'react-dom' -> Esta deprecated
import {createRoot} from "react-dom/client";
import React from "react";

// importar componente proprio, exportado em seu arquivo original como "EXPORT DEFAULT", pode ter qualquer nome desde que tenha primeira letra maiuscula
import App from "./App";

const el = document.getElementById('root');
const root = createRoot(el);
// Passando string, o conteudo será exatamente o que esta escrito
// ReactDOM.render('Olá React!!!', el); Esta deprecated

// Passando tag (tag HTML dentro do scopo react é o JSX) fora de uma string, o conteudo será apenas o que esta escrito dentro da tag
// root.render(
//     <div>
//         <First></First>
//         <WithParameters
//             title='Student Situation'
//             student='Pedro da Sirva'
//             score={9.3}
//         />
//         <Fragment />
//     </div>
// );

root.render(
    <App />
);