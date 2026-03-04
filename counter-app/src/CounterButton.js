import React, { Component } from 'react';

class CounterButton extends Component {
constructor(props) {
super(props);
this.state = {
count: 0
};
}

handleClick = () => {
this.setState(prevState => ({
count: prevState.count + 1
}));
};
render() {
return (
<div style={{ textAlign: 'center', marginTop: '50px' }}>
<h1>Counter: {this.state.count}</h1>
<button onClick={this.handleClick}>Click Me</button>
</div>
);
}
}

export default CounterButton;