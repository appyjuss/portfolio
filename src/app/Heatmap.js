import React, { useEffect } from 'react';
import GitHubCalendar from 'react-github-calendar';

function GitHubHeatMap() {
  // Define a theme with darker colors for non-contributed days
  const colorTheme = {
    dark: ['#1a1a1a', '#484a49', '#808080', '#b5b5b5', '#e8e8e8'],  // Adjusted first color for non-contributions
    light: ['#e0e0e0', '#c6e48b', '#7bc96f', '#239a3b', '#196127'],  // Optional light theme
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
