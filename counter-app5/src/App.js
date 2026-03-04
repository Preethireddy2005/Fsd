import React, { useState } from 'react';
import Message from './Message';

function App() {
const [showMessage, setShowMessage] = useState(false);
const toggleMessage = () => {
setShowMessage(prev => !prev);
};
return (
<div style={{ textAlign: 'center', marginTop: '100px' }}>
<h1>React Conditional Render a component in the browser</h1>
<button onClick={toggleMessage} style={{ padding: '10px', margin: '10px' }}>
{showMessage ? 'Hide' : 'Show'} Message
</button>

{/* ✅ Conditional Rendering Here */}
{showMessage&&<Message />}
</div>
);
}
export default App;