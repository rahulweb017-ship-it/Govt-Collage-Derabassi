import React from 'react';
import YouthClubPage from './YouthClubPage';

// Youth Festival operates directly under the College Youth Club.
// Visiting /extra-curricular/youth-festival or /youth-festival opens the Youth Club page
// and scrolls smoothly to the Youth Festival & Cultural Activities (Session 2025-26) block.
const YouthFestivalPage = () => {
  return <YouthClubPage initialSection="youth-festival" />;
};

export default YouthFestivalPage;
