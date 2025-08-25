import React, { Component } from 'react';

type State = {
  Color: string;
  tempColor: string;
};

export default class Exercise2 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      Color: '',
      tempColor: ''
    };
  }

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    this.setState({ Color: this.state.tempColor });
  };

  handleChangeColor = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ tempColor: e.target.value });
  };

  render() {
    return (
      <div>
        <h2>Color: {this.state.Color}</h2>
        <form onSubmit={this.handleSubmit}>
          <h3>Form</h3>
          <input type="color" onChange={this.handleChangeColor} />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
