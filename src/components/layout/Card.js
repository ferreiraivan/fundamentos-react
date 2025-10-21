import './Card.css'
import React from "react";

// CHILDREN é uma propriedade (parametro) que faz parte do REACT com a responsabilidade de renderizar outro componente
//  (e seus parametros) passado como filho
export default (props) => {
    const {title, children, color} = props

    const cardStyle = {
        backgroundColor: color || '#F00',
        borderColor: color || '#F00',
    }

    return (
        <div className="Card" style={cardStyle}>
            <div className="Title">
                {title}
            </div>
            <div className="Content">
                {children}
            </div>
        </div>
    )
}