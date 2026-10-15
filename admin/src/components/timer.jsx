import { useState, useEffect } from "react";

function Timer() {

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {
            setSeconds(seconds => seconds + 1);
        }, 1000);

        return () => {
            clearInterval(interval);
        };

    }, []);

    return (
        <div>
            <h2>Timer</h2>

            <p>
                Seconds: {seconds}
            </p>
        </div>
    );
}

export default Timer;