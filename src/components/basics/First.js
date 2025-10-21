import React from 'react'

export default function First() {
    const msg = 'Be welcome!!'

    // Para colocar conteudo dentro da tag, vindo de uma variavel, o JSX exige que coloque entre CHAVES
    return (
        <div>
            <h2>First Component</h2>
            <p>{msg}</p>
        </div>
    )
}