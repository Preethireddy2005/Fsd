import React, { useState } from 'react';
function ClickCounter() {
const [count, setCount] = useState(0);

return (
<div style={{ textAlign: 'center', marginTop: '50px' }}>
<h1>Click Count: {count}</h1>
<button onClick={() =>setCount(count + 1)}>Click Me</button>
</div>
);
}

export default ClickCounter;