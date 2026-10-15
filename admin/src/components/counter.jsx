import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    function increase() {
        setCount(count + 1);
    }

    function decrease() {
        setCount(count - 1);
    }

    return (
        <div>
            <h2>Counter</h2>

            <p>Count: {count}</p>

            <button onClick={increase}>
                +
            </button>

            <button onClick={decrease}>
                -
            </button>
        </div>
    );
}

export default Counter;