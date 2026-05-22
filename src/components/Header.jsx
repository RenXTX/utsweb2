import React, { useState, useEffect } from 'react';

const Header = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setTime(`${hrs}:${mins}:${secs}`);
    };

    const timerId = setInterval(updateClock, 1000);
    updateClock();

    return () => clearInterval(timerId);
  }, []);

  return (
    <header className="ps2-header">
      <div className="container header__inner">
        <div className="brand">
          <span className="system-status">● SYSTEM ACTIVE</span>
          <h1 className="system-title">PROXY FEEDBACK TERMINAL_</h1>
        </div>
        <div className="console-clock" id="clock-display">{time}</div>
      </div>
    </header>
  );
};

export default Header;
