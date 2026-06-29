import React, { useEffect } from 'react';
import GitHubCalendar from 'react-github-calendar';

function GitHubHeatMap() {
  // Define a theme with darker colors for non-contributed days
  const colorTheme = {
    dark: ['#1a1014', '#5c2c3a', '#a14d63', '#e08aa3', '#ffb7c5'],  // sakura ramp
    light: ['#fde7ef', '#ffb7c5', '#ff8fb1', '#ff5d8f', '#c2185b'],
  };



  return (
    <div className="github-calendar-container flex justify-center items-center align-middle">
      <GitHubCalendar
        username="appyjuss"
        theme={colorTheme}
        colorScheme="dark" // Forces the use of the dark theme
        blockSize={50} // Size of the contribution blocks
        blockMargin={5} // Margin between blocks
        fontSize={16} // Font size for the text
      />
    </div>
  );
}

export default GitHubHeatMap;
