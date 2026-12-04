import React from 'react';

const MESSAGE = 'Connecting to server, please wait...';

const SlowServerNotice = ({ waitStage }) => {
  return (
    <div className="mt-3 min-h-10 grid place-items-center">
      <p
        aria-hidden="true"
        className="col-start-1 row-start-1 text-sm text-center text-sky-500/80 transition-opacity duration-300 motion-reduce:transition-none animate-pulse"
      >
        {MESSAGE}
      </p>
      <span className="sr-only" aria-live="polite">
        {MESSAGE}
      </span>
    </div>
  );
};

export default SlowServerNotice;
