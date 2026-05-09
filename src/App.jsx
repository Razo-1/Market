import React from "react"
import Header from "./component/Header/header"
import { Main } from "./component/Main/Main";
import { Shop } from "./component/Shop/Shop";
import style from './App.module.css';

class App extends React.Component{

  render(){
    return(
      <>
      <Header nav={this.props.nav}/>
      <div className={style.screen}>
        <Main />
        <Shop products={this.props.products}/>
      </div>
      </>
    )
  }
}

export default App
