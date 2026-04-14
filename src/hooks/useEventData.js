import { useState, useEffect } from 'react';

const MOCK_MOVIES = [
  { id: 1, title: 'Dhurandhar 2', duration: 130, startsIn: 15 },
  { id: 2, title: 'Dhurandhar 1', duration: 125, startsIn: 45 },
  { id: 3, title: 'Dr Abhishek Video', duration: 50, startsIn: 90 }
];

export function useEventData() {
  const [movies] = useState(MOCK_MOVIES);
  
  const [foodCourtWait, setFoodCourtWait] = useState(12); // minutes
  const [washroomWait, setWashroomWait] = useState(3); // minutes
  const [washroomStatus, setWashroomStatus] = useState('Open'); // Open, Cleaning

  // Randomize wait times every 5 seconds to simulate dynamic real-time crowd data
  useEffect(() => {
    const interval = setInterval(() => {
      // Food court wait time fluctuates between 5 and 25 mins
      setFoodCourtWait(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        let newVal = prev + change;
        if (newVal < 5) newVal = 5;
        if (newVal > 25) newVal = 25;
        return newVal;
      });

      // Washroom wait time fluctuates between 0 and 10 mins
      setWashroomWait(prev => {
        const change = Math.floor(Math.random() * 3) - 1; // -1 to +1
        let newVal = prev + change;
        if (newVal < 0) newVal = 0;
        if (newVal > 10) newVal = 10;
        return newVal;
      });

      // 5% chance washroom goes into cleaning mode for a short time
      setWashroomStatus(prev => {
        if (prev === 'Cleaning') {
          return Math.random() > 0.8 ? 'Open' : 'Cleaning'; // 20% chance to finish cleaning
        }
        return Math.random() > 0.95 ? 'Cleaning' : 'Open';
      });

    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return {
    movies,
    foodCourtWait,
    washroomWait,
    washroomStatus
  };
}
