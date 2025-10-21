import "./Counter.css";
import React from 'react';
import Display from "./Display";
import Controllers from "./Controllers";
import FormPass from "./FormPass";

class Counter extends React.Component {

    state = {
        number: this.props.initNumber || 0,
        pass: this.props.initPass || 5,
    }

    /*
    Setar função chamada via this como sendo da instancia atual
     */
    // constructor(props) {
    //     super(props);
    //
    //     this.inc = this.inc.bind(this);
    // }

    /*
    Para mitigar o erro de nao rodar função por nao compreender a instancia atual, basta colocar o set em uma arrow
     */
    inc = () => {
        this.setState({
            number: this.state.number + this.state.pass,
        })
    }

    dec = () => {
        this.setState({
            number: this.state.number - this.state.pass,
        })
    }

    setPass = (newPass) => {
        this.setState({
            pass: newPass,
        })
    }

    render() {
        return (
            <div className="counter">
                <h2>Counter</h2>
                <Display number={this.state.number}/>
                <FormPass pass={this.state.pass} passDefining={this.setPass}/>
                <Controllers inc={this.inc} dec={this.dec}/>
            </div>
        )
    }
}

export default Counter
