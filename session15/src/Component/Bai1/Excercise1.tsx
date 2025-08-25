import React, { Component } from 'react'
type State= {
  user: {
    email:string
  }
}
export default class Bai1 extends Component<{},State> {
constructor(props :{}){
  super(props);
  this.state= {
    user :{email:""} 
  }
}
handleSubmit =(e: React.ChangeEvent<HTMLFormElement>)=>{
  console.log(this.state);
  
  e.preventDefault()
}
handleChangeInput =(e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      this.setState({ ...this.state, [name]: value });
    };
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h2>Form</h2>
            <p>form</p>
            
            
                <input type="text"  placeholder='Email' onChange={this.handleChangeInput}/>
                <button>Submit</button>
        </form>
      </div>
    )
  }
}
