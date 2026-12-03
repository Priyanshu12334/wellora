import React from 'react';

const STAGE_MESSAGES = {
  1: 'Connecting to server...',
  2: 'Waking up the server, this can take a moment...',
};

const SlowServerNotice = ({ waitStage }) => {
  const activeMessage = STAGE_MESSAGES[waitStage] || '';

  return (
    <div className="mt-3 min-h-10 grid place-items-center">
      <p
        aria-hidden="true"
        className={`col-start-1 row-start-1 text-sm text-center text-text-secondary transition-opacity duration-300 motion-reduce:transition-none ${
          waitStage === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
        }`}
      >
        {STAGE_MESSAGES[1]}
      </p>
      <p
        aria-hidden="true"
        className={`col-start-1 row-start-1 text-sm text-center text-text-secondary transition-opacity duration-300 motion-reduce:transition-none ${
          waitStage === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
        }`}
      >
        {STAGE_MESSAGES[2]}
      </p>
      <span className="sr-only" aria-live="polite">
        {activeMessage}
      </span>
    </div>
  );
};

export default SlowServerNotice;
