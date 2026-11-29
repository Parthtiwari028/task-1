import React from 'react';
import Card from './Card';
import './Swimlane.css';

export default class Swimlane extends React.Component {
  render() {
    const cards = this.props.clients.map(client => (
      <Card
        key={client.id}
        id={client.id}
        name={client.name}
        description={client.description}
        status={client.status}
      />
    ));

    return (
      <div className="Swimlane">
        <div className="Swimlane-title">{this.props.name}</div>
        <div
          className="Swimlane-column Swimlane-dragColumn"
          ref={this.props.dragulaRef}
          data-lane={this.props.name}
        >
          {cards}
        </div>
      </div>
    );
  }
}
