 import React, { useState, useEffect, useRef } from 'react';
import './Times.css';

function Times() {
  const [startTime, setStartTime] = useState('');
  const [stopTime, setStopTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [errors, setErrors] = useState({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [activePhase, setActivePhase] = useState('');
  const intervalRef = useRef(null);

  const formatTime = (date) => date.toTimeString().slice(0, 8);

  // Convert "HH:mm:ss" to total seconds from start of day
  const timeToSeconds = (time) => {
    if (!time) return null;
    const [hours, minutes, seconds] = time.split(':').map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  };

  const secondsToDuration = (secs) => {
    if (secs == null || secs < 0) return null;
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h}h ${m}m ${s}s`;
  };

  // Live clock for current time
  const [currentTime, setCurrentTime] = useState(formatTime(new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(formatTime(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Handle running timer between Start and Stop
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Validation errors for time order
  useEffect(() => {
    const newErrors = {};
    const startSecs = timeToSeconds(startTime);
    const stopSecs = timeToSeconds(stopTime);
    const endSecs = timeToSeconds(endTime);

    if (startTime && stopTime && startSecs > stopSecs) {
      newErrors.stopTime = 'Stop Time must be after or equal to Start Time.';
    }

    if (stopTime && endTime && stopSecs > endSecs) {
      newErrors.endTime = 'End Time must be after or equal to Stop Time.';
    }

    setErrors(newErrors);
  }, [startTime, stopTime, endTime]);

  const resetTimes = () => {
    setStartTime('');
    setStopTime('');
    setEndTime('');
    setErrors({});
    setElapsedSeconds(0);
    setIsRunning(false);
    setActivePhase('');
    clearInterval(intervalRef.current);
  };

  const handleStart = () => {
    const now = new Date();
    const timeStr = formatTime(now);
    setStartTime(timeStr);
    setStopTime('');
    setEndTime('');
    setElapsedSeconds(0);
    setIsRunning(true);
    setActivePhase('start');
  };

  const handleStop = () => {
    const now = new Date();
    const timeStr = formatTime(now);
    setStopTime(timeStr);
    setIsRunning(false);
    setActivePhase('stop');
  };

  const handleEnd = () => {
    const now = new Date();
    const timeStr = formatTime(now);
    setEndTime(timeStr);
    setIsRunning(false);
    setActivePhase('end');
  };

  // Calculate dynamic durations
  const startSecs = timeToSeconds(startTime);
  const stopSecs = timeToSeconds(stopTime);
  const endSecs = timeToSeconds(endTime);

  // If running, update elapsedSeconds to match current time - startTime dynamically
  useEffect(() => {
    if (isRunning && startSecs != null) {
      const nowSecs = timeToSeconds(formatTime(new Date()));
      setElapsedSeconds(nowSecs - startSecs);
    }
  }, [currentTime]); // Update elapsed time every second based on current time

  return (
    <div className="time-container">
      <h2>Time Counter with Start, Stop, End</h2>
      <div className="live-time">
        <h4 style={{ textAlign: 'center' }}>
          <strong>Current Time:</strong> {currentTime}
        </h4>
      </div>

      <div className="output">
        <p className={activePhase === 'start' ? 'highlight' : ''}>
          <strong>Start Time:</strong> {startTime || 'Not set'}
        </p>
        <p className={activePhase === 'stop' ? 'highlight' : ''}>
          <strong>Stop Time:</strong> {stopTime || 'Not set'}
        </p>
        <p className={activePhase === 'end' ? 'highlight' : ''}>
          <strong>End Time:</strong> {endTime || 'Not set'}
        </p>

        <p>
          <strong>Elapsed Time (Start to Now):</strong>{' '}
          {elapsedSeconds >= 0 ? secondsToDuration(elapsedSeconds) : '0h 0m 0s'}
        </p>

        {startTime && stopTime && !errors.stopTime && (
          <p>
            <strong>Duration (Start to Stop):</strong>{' '}
            {secondsToDuration(stopSecs - startSecs)}
          </p>
        )}

        {stopTime && endTime && !errors.endTime && (
          <p>
            <strong>Duration (Stop to End):</strong>{' '}
            {secondsToDuration(endSecs - stopSecs)}
          </p>
        )}
      </div>

      {errors.stopTime && <p className="error-text">{errors.stopTime}</p>}
      {errors.endTime && <p className="error-text">{errors.endTime}</p>}

      <div className="button-group">
        <button onClick={handleStart} disabled={isRunning}>
          Start
        </button>
        <button onClick={handleStop} disabled={!isRunning}>
          Stop
        </button>
        <button onClick={handleEnd} disabled={!stopTime}>
          End
        </button>
        <button className="reset-button" onClick={resetTimes}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Times;
