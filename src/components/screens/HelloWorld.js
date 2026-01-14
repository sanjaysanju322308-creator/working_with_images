import React, { Component } from "react";
import car from "../../assets/image/images.jpeg";

export default class HelloWorld extends Component {
  render() {
    return (
      <>
        <img src={car} alt="image" width="300" />
        <img
          src={require("../../assets/image/images.jpeg").default}
          alt="Image"
          width="300"
        />
      </>
    );
  }
}
