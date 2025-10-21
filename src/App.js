import React from 'react'
import First from "./components/basics/First";
import WithParameters from "./components/basics/WithParameters";
import Fragment from "./components/basics/Fragment";
import Random from "./components/basics/Random";
import Card from "./components/layout/Card";
import './App.css'
import Family from "./components/basics/Family";
import FamilyMembers from "./components/basics/FamilyMembers";
import StudentList from "./components/repetition/StudentList";
import ProductsTable from "./components/repetition/ProductsTable";
import ParOuImpar from "./components/conditional/ParOuImpar";
import UserInfo from "./components/conditional/UserInfo";
import DirectFather from "./components/communications/DirectFather";
import IndirectFather from "./components/communications/IndirectFather";
import Input from "./components/form/Input";
import Counter from "./components/counter/Counter";
import Mega from "./components/mega/Mega";

// Ao usar EXPORT DEFAULT a função pode ser anonima (ex.: "export default function(props)")
// export default function App(props) {
//     return (
//         <div>
//             <h1>React Fundamentals</h1>
//             <Fragment />
//             <WithParameters
//                 title='Student Situation'
//                 student='Pedro da Sirva'
//                 score={9.3}
//             />
//             <First></First>
//         </div>
//     )
// }

// Usando ARROW function
// export default (props) => {
//     return (
//         <div>
//             <h1>React Fundamentals (ARROW)</h1>
//             <Fragment />
//             <WithParameters
//                 title='Student Situation'
//                 student='Pedro da Sirva'
//                 score={9.3}
//             />
//             <First></First>
//         </div>
//     )
// }

// Quando há apenas 1 parametro, pode-se NAO USAR PARENTESIS
// export default props => {
//     return (
//         <div>
//             <h1>React Fundamentals (Without parentesis)</h1>
//             <Fragment />
//             <WithParameters
//                 title='Student Situation'
//                 student='Pedro da Sirva'
//                 score={9.3}
//             />
//             <First></First>
//         </div>
//     )
// }

// Quando NAO há parametro, usa-se PARENTESIS vazio
// export default () => {
//     return (
//         <div>
//             <h1>React Fundamentals ()</h1>
//             <Fragment />
//             <WithParameters
//                 title='Student Situation'
//                 student='Pedro da Sirva'
//                 score={9.3}
//             />
//             <First></First>
//         </div>
//     )
// }

// Com ARROWS pode-se não utilizar corpo ({}), porem deve-se retirar a expressao "return"
export default () => <div id='App'>
    <h1>React Fundamentals ()</h1>

    <div className="Cards">
        <Card title='#13 - Mega-Sena Challange' color="#B9006E">
            <Mega qty={8}/>
        </Card>
        <Card title='#12 - Counter (Input)' color="#424242">
            <Counter initNumber={10}/>
        </Card>
        <Card title='#11 - Controlled Component (Input)' color="#E45F56">
            <Input />
        </Card>
        <Card title='#10 - Indirect Communication' color="#8BAD39">
            <IndirectFather />
        </Card>
        <Card title='#09 - Direct Communication' color="#59323C">
            <DirectFather />
        </Card>
        <Card title='#08 - Conditional Rendering' color="#982395">
            <ParOuImpar number={21}></ParOuImpar>
            <UserInfo user={{nome: 'Loyola'}}></UserInfo>
        </Card>
        <Card title='#07 - Repetition Challange' color="#3A9AD9">
            <ProductsTable></ProductsTable>
        </Card>
        <Card title='#06 - Repetition' color="#FF4C65">
            <StudentList></StudentList>
        </Card>
        <Card title='#05 - Component with children' color="#00C8F8">
            <Family lastName="Ferreira">
                <FamilyMembers name="Pedro"/>
                <FamilyMembers name="Ana"/>
                <FamilyMembers name="Gustavo"/>
            </Family>
        </Card>
        <Card title='#04 - Random' color="#FA6900">
            <Random
                max={27}
                min={12}
            />
        </Card>
        <Card title='#03 - Fragment' color="#E94C6F">
            <Fragment/>
        </Card>
        <Card title='#02 - With Parameters' color="#E8B71A">
            <WithParameters
                title='Student Situation'
                student='Pedro da Sirva'
                score={9.3}
            />
        </Card>
        <Card title='#01 - First Component' color="#588C73">
            <First></First>
        </Card>
    </div>
</div>

