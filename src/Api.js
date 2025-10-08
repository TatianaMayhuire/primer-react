import React, { Component } from "react";
import "./App.css";

class Api extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: []
    };
  }

  componentDidMount() {
    // Conexión a la API de Wikipedia
    fetch("https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=react&format=json&origin=*")
      .then(response => response.json())
      .then(result => {
        this.setState({ data: result.query.search });
      })
      .catch(error => console.log("Error al cargar datos:", error));
  }

  render() {
    return (
      <div className="api-container">
        <h2>Resultados desde Wikipedia</h2>
        <ul>
          {this.state.data.map((item, index) => (
            <li key={index}>
              <strong>{item.title}</strong>
              <p dangerouslySetInnerHTML={{ __html: item.snippet }}></p>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Api;
