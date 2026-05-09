import React from "react";

class Nav extends React.Component {
    
    render(){
        return(
            <ul>
                {this.props.nav.map(el=> <li>{el}</li>)}
            </ul>
        )
    }
}

export {Nav}