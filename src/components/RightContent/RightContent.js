import React, { useState, useEffect }  from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import {Link} from 'react-router-dom';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import * as utils from "../../environments/environment";

const baseURL = utils.baseURL;

export default function RightContent({refreshUsers}) {

    const [topAskers, setTopAskers] = useState([]);
    const [topAnswers, setTopAnswers] = useState([]);
    const [currentURL, setCurrentURL] = useState([]);
    const avColors = ['purple','orange','red','blue','green','brown'];

    const getTopAskers = () => {

        fetch(baseURL + "topAskers")
            .then((response) => response.json())
            .then((data) => {
                setTopAskers(data);
            });
    };

    const checkURL = () => {

        let location = window.location;
        if(location.pathname.toLowerCase().includes('/ask'.toLowerCase())){
            setCurrentURL(false);
        }else {
            setCurrentURL(true);
        }
    };

    const getTopAnswers = () => {

        fetch(baseURL + "topAnswers")
            .then((response) => response.json())
            .then((data) => {
                setTopAnswers(data);
            });
    };

    const prepareTopUsers = (users,colorIndex) => {
        const userElements = [];

        if(users.length > 0) {
            users.map((user,i) =>{
                userElements.push(<ListItem key={i} alignItems="flex-start">
                    <ListItemAvatar>
                        <Avatar alt={user.userName} sx={{ bgcolor: avColors[(colorIndex + i)] }} src={user.profileImg}  />
                    </ListItemAvatar>
                    <ListItemText
                    primary={user.userName} 
                    secondary={
                        <React.Fragment>
                        <Typography
                            sx={{ display: 'inline' }}
                            component="span"
                            variant="body2"
                            color="text.primary"
                        >
                            &nbsp;
                        </Typography>
                         {(colorIndex) ? user.lastAnsweredQuestionTitle : user.lastAskedQuestionTitle}
                        </React.Fragment>
                    }
                    />
                </ListItem>);
                if((i+1) < users.length){
                    userElements.push(<Divider key={5+i} variant="inset" component="li" />); 
                }
            });
            return userElements;
        }
        
    }

    useEffect(() => {
        getTopAskers();
        getTopAnswers();
    }, [refreshUsers]);


  return (
        <Container style={ {padding:'0px 70px 0px 8px'} }>
            <Box component='div' style={ {padding:'19px', margin:'0px 0px 4px 0px', backgroundColor:'#fff'} }>
                {currentURL && (<Link style={{ textDecoration:'none'}} to="/ask"><Button variant="contained" style={ {padding:'7px', width:'100%'}}>Ask Question</Button></Link>)}
                {!currentURL && (<ChatBubbleIcon color="primary" sx={{ fontSize: 80 }}/>)}
            </Box>
            <Box component='div' style={ {padding:'0px', margin:'0px 0px 4px 0px', backgroundColor:'#fff'} }>
                <Typography
                    sx={{ display: 'inline-block' }}
                    variant="h7" component="div"
                    color="#000"
                    style={{padding:'10px 0 0 10px',fontWeight:'500'}}
                >
                    Top Askers
                </Typography>
                <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                    {prepareTopUsers(topAskers,0)}
                </List>
            </Box>

            <Box component='div' style={ {padding:'0px', margin:'0px 0px 4px 0px', backgroundColor:'#fff'} }>
                <Typography
                    sx={{ display: 'inline-block' }}
                    variant="h7" component="div"
                    color="#000"
                    style={{padding:'10px 0 0 10px',fontWeight:'500'}}
                >
                    Top Answerers
                </Typography>
                <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                    {prepareTopUsers(topAnswers,3)}
                </List>
            </Box>
        </Container>
        
   
  );
}
