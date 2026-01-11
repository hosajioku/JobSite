import React from 'react'
import NavBarJobListing from '../Component/NavBarJobListing'
import HomePageUI from '../Component/HomePageUI'
import JobsList from '../Component/JobsList'
import JobDetails from '../Component/JobDetails'

const Homepage = () => {
  return (
    <div>
        <HomePageUI/>
        <JobsList/>
    </div>
  )
}

export default Homepage