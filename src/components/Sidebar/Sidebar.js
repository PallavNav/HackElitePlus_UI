import React, { useState, useEffect }  from 'react';
import { useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Home, Forum, LocalOffer } from '@mui/icons-material';
import { NavLink } from "react-router-dom";
import * as utils from "../../environments/environment";
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';

const baseURL = utils.baseURL;

const data = [
    { icon: <Home />, label: 'Home', linkTo:"/"},
    { icon: <PersonIcon />, label: 'Profile', linkTo:'/user'},
    { icon: <Forum />, label: 'Communities', linkTo:"/community"},
    { icon: <InfoIcon />, label: 'About Us', linkTo:"/aboutUs"},
    { icon: <LocalOffer />, label: 'Top Tags', linkTo:false},
  ];

export default function Sidebar({setSearchTag,refreshTag}) {
    const [open, setOpen] = React.useState(true);
    const [topTags, setTopTags] = useState([]);
    const [selectedTag, setSelectedTag] = useState([]);

    const location = useLocation();

    const getToptags = () => {

        fetch(baseURL + "topTags")
            .then((response) => response.json())
            .then((data) => {
                data.forEach((tag) => {
                    if(tag.tagName === 'Daimler') {
                        tag.tagName = 'Vue JS'; 
                    }
                });
                setTopTags(data);
            });
    };

    const tagSearchClick = (tagName) => {
       
        setSearchTag(tagName);
        setSelectedTag(tagName);
    }

    useEffect(() => {
      //  getToptags()
    }, [refreshTag]);

    // React.useReducer(() => ({
    //     getToptags()
    // }))[1];

  return (
        <Container style={ {padding:'0px'} }>
            
            <Box component='div' style={{padding:'40px 10px 10px 30px'}}>
              
                <Box>
                {data.map((item, index) => (

                    <NavLink exact style={{ textDecoration:'none', color:'#000'}} activeStyle={{ color:'#1976d2' }} to={item.linkTo}>
                        <ListItemButton
                            key={index}
                            style={{padding:'7px 5px'}}
                            sx={{ py: 0, minHeight: 32}}
                        >
                            <ListItemIcon style={{minWidth:'40px'}} sx={{ color: 'inherit' }}>
                            {item.icon}
                            </ListItemIcon>
                            <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{ fontSize: 14, fontWeight: '500' }}
                            />
                        </ListItemButton>
                    </NavLink>
                ))}

                {topTags.map((item,i) =>(
                    <ListItemButton
                        onClick={() => tagSearchClick(item.tagName)}
                        key={i}
                        style={{margin:'0px 0px 0px 30px'}}
                        sx={{ py: 0, minHeight: 25, color: (location.pathname == "/tagsearch" && selectedTag == item.tagName) ? "#1976d2" : "rgba(0,0,0,0.5)" }}
                    >
                        <ListItemText
                        style={{margin:'0px'}}
                        primary={item.tagName}
                        primaryTypographyProps={{ fontSize: 12, fontWeight: '500' }}
                        />
                    </ListItemButton>
                ))}

                </Box>
                    
            </Box>

        </Container>
  );
}