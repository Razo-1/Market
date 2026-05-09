import { Card } from "../Card/Card";
import React from "react";
import style from './Shop.module.css'

class Shop extends React.Component {

    render(){
        return(
            <div className={style.prod}>
                {this.props.products.map(el => <Card products={el}/>)}
            </div>
        )
    }
}

export {Shop}