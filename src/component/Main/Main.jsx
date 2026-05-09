import React from "react";
import style from './Main.module.css'

class Main extends React.Component {

    render(){
        return(
            <div>
                <h1 className={style.title}>Get Your Best<br />Gadget Everywhere</h1>
                <p className={style.text}>The most complete gadget marketplace in the nation.Get 30% off for your first purchase</p>
                <button className={style.shop}>Shop now</button>
            </div>
        )
    }
}

export {Main}