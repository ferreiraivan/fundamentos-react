import React, {useState} from "react";
import IndirectChild from "./IndirectChild";

export default props => {
    /*
    O useState retorna um array de 2 posições, a 1° é o estado anterior (ou inicial se for a primeira vez) e a 2° é uma função
    interna (dispatchSetState(fiber, queue, action)) responsavel por alterar o estado. [name, setName] por exemplo,
    é a desestruturação do array recebido de useState, onde name é o estado e setName a função de alteração.
     */
    const [name, setName] = useState('?');
    const [age, setAge] = useState(0);
    const [nerd, setNerd] = useState(false);

    function infoProvider(name, age, nerd) {
        setName(name);
        setAge(age);
        setNerd(nerd);
    }

    return (
        <div>
            <div>
                <span>{name} </span>
                <span><strong>{age}</strong> </span>
                <span>{nerd ? 'True' : 'False'}!!</span>
            </div>
            <IndirectChild whenClick={infoProvider}/>
        </div>
    )
}
