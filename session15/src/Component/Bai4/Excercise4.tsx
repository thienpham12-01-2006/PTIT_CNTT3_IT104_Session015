import React, { Component, type ChangeEvent, type FormEvent } from "react";

type State = {
  progress: string;
};

export default class Exersice04 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      progress: "",
    };
  }
  render() {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      this.setState({ ...this.state, [name]: value });
    };

    const submitForm = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      console.log(this.state);
    };

    return (
      <>
        <div>Tiến độ hoàn thành: {this.state.progress}%</div>
        <form action="" onSubmit={submitForm}>
          <input
            type="range"
            name="progress"
            id="progress"
            onChange={handleChange}
          />
          <input type="submit" name="" id="" />
        </form>
      </>
    );
  }
}