import React, { Component } from 'react';

class Form extends Component {
  state = {
    name: '',
    job: '',
  };

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({
      [name]: value,
    });
  };

  submitForm = () => {
    if (this.state.name && this.state.job) {
      this.props.handleSubmit(this.state);
      this.setState({ name: '', job: '' });
    }
  };

  render() {
    const { name, job } = this.state;

    return (
      <form>
        <label>Nombre</label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={this.handleChange}
        />

        <label>Trabajo</label>
        <input
          type="text"
          name="job"
          value={job}
          onChange={this.handleChange}
        />

        <input type="button" value="Agregar" onClick={this.submitForm} />
      </form>
    );
  }
}

export default Form;
