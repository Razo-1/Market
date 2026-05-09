import React from "react";
import style from './Card.module.css'

class Card extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            'count' : 0,
            'sum' : 0
        }
    }

    minus = () =>{
        this.setState({'count' : this.state.count > 0 ? --this.state.count : 0},this.sum())
    }
    plus = () => {
        this.setState({'count' : ++this.state.count},this.sum())
    }
    sum = () => {
        this.setState({'sum' : ((0 + this.state.count) * this.props.products.price).toFixed(1)})
    }
    render(){
        const {products} = this.props
        return(
            <div className={style.card}>
                <img src={products.image}/>
                <h4 className={style.title}>{products.title}</h4>
                <div className={style.rating}>
                    <span>{products.rating.rate}</span>
                </div>
                <div className={style.buyLogic}>
                    <button onClick={this.minus}>&#60;</button>
                    <div>
                        <h3>{this.state.count}</h3>
                    </div>
                    <button onClick={this.plus}>&#62;</button>                   
                </div>
                <h5 className={style.total}>Total $ {this.state.sum}</h5>
                <button className={style.buy}>Buy</button>
            </div>
            
        )
    }
}

export {Card}