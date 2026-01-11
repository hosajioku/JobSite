import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from './JobListing/HomePage'
import JobDetails from './Component/JobDetails'
import PostJob from './Component/PostJob'
import CommunityPage from './Component/CommunityPage'
import NavBarJobListing from './Component/NavBarJobListing'
import FindWork from './Component/FindWork'
import FindTalent from './Component/FindTalent '
import TalentProfile from './Component/TalentProfile'
import JobSignIn from './Component/JobSignIn'
import JobSignUp from './Component/JobSignUp'
import SavedJob from './Component/SavedJob'
import EngineeringJob from './Component/EngineeringJob'
import DesignJob from './Component/DesignJob'
import MarketingJob from './Component/MarketingJob'


const App = () => {
  return (
    <Router>
      <NavBarJobListing/>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path="/job/:id" element={<JobDetails />} />
          <Route path="/post-job" element={<PostJob />} />
           <Route path="/community" element={<CommunityPage />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path='/find-work' element={<FindWork/>}/>
          <Route path='/find-talent' element={<FindTalent/>}/>
          <Route path='/talent/:id' element={<TalentProfile/>}/>
          <Route path='signin' element={<JobSignIn/>}/>
          <Route path='/signup' element={<JobSignUp/>}/>
          <Route path='/saved-jobs' element={<SavedJob/>}/>
          <Route path='/categories/engineering' element={<EngineeringJob/>}/>
          <Route path='/categories/design' element={<DesignJob/>}/>
          <Route path='/categories/marketing' element={<MarketingJob/>}/>
      </Routes>
    </Router>
  )
}

export default App