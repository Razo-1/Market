import {Nav} from '../Nav/nav.jsx';
import React from "react";
import style from  './header.module.css'

class Header extends React.Component{
    

    render(){
        return(
            <header className={style.header}>
                <div className={style.logo}>
                    <h1>Logo</h1>
                </div>
                <div className={style.nav}>
                    <Nav nav={this.props.nav}/>
                </div>
                <div className={style.menuButton}>
                    <button>Sign in</button>
                </div>
            </header>
        )
    }
}

export default Header