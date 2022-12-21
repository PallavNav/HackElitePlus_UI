import React, { useState } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Grid from '@material-ui/core/Grid';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Sidebar from './components/Sidebar/Sidebar';
import RightContent from './components/RightContent/RightContent';
import AskQuestion from './containers/askQuestion/askQuestion';
import Dashboard from './containers/dashboard/Dashboard';
import Userprofile from './containers/userProfile/userProfile';
import QuestionDetails from './containers/questionDetails/questionDetails';
import UserNotification from './containers/notifications/notification'; 
import Community from './containers/community/community'; 
import DaimlerSites from './containers/daimlerSites/daimlerSites'; 
import SearchResult from './containers/searchResult/searchResult';
import TagSearch from './containers/searchResult/tagSearch';

import AboutUs from './containers/aboutUs/aboutUs'; 

function App() {

  const [searchData, setSearchData] = useState([]);
  const [currentUser, setCurrentUser] = React.useState(0);
  const [onRefresh, setRefresh] = React.useState(0);
  const [searchTag, setSearchTag] = useState([]);
  const [refreshSideContent, setRefreshSideContent] = useState(0);

  const onCurrentUserChange = (userId) => {
    setCurrentUser(userId);
  };

  const refreshTopTagsAndTopUsers = () =>{
    let count = refreshSideContent +1 ;
    setRefreshSideContent(count);
  }

  return (    
    <Router>
      <Header currentUserChangeUpdate={onCurrentUserChange} setSearchData={setSearchData}/>    
      <Grid container style={ {width:"100%", backgroundColor:'#F2F2F2', margin:'0px'}} spacing={3}>
      <Grid item style={{padding:'0px',minHeight:'550px'}} xs={false} md={2}>
        <Sidebar refreshTag={refreshSideContent} setSearchTag={setSearchTag} />
      </Grid>
      <Grid style={ {padding:'0px',backgroundColor:'#fff'} } item xs={12} md={7}>
        <Switch>
          <Route exact path="/">
            <Dashboard />
          </Route>
          <Route path="/ask">
            <AskQuestion currentUser={currentUser} refreshSideContent={refreshTopTagsAndTopUsers}/>
          </Route>
          <Route path="/user">
            <Userprofile />
          </Route>
          <Route path="/questionDetails">
            <QuestionDetails currentUser={currentUser} refreshSideContent={refreshTopTagsAndTopUsers} />
          </Route>
          <Route path="/notification">
            <UserNotification />
          </Route>
          <Route path="/community">
            <Community />
          </Route>
          <Route path="/daimlersites">
            <DaimlerSites />
          </Route>
          <Route path="/searchresult">
            <SearchResult searchData={searchData}/>
          </Route>
          <Route path="/tagsearch">
            <TagSearch searchTag={searchTag}/>
          </Route>
          <Route path="/aboutUs">
            <AboutUs />
          </Route>
        </Switch>
      </Grid>
      <Grid style={ {padding:'0px'} } item sm={false} md={3}>
        <RightContent refreshUsers={refreshSideContent} />
      </Grid>
      </Grid>
      <Footer />
    </Router>
  );
}
export default App;