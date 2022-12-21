/** @format */

import * as React from "react";
import { useEffect } from "react";
import {
    BrowserRouter as Router,
    Link,
    Switch,
    Route,
    useLocation,
} from "react-router-dom";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import MailIcon from "@mui/icons-material/Mail";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MilitaryTechSharpIcon from "@mui/icons-material/MilitaryTechSharp";
import ContactSupportSharpIcon from "@mui/icons-material/ContactSupportSharp";
import FeaturedPlayListSharpIcon from "@mui/icons-material/FeaturedPlayListSharp";
import MoreIcon from "@mui/icons-material/MoreVert";
import Tooltip from "@mui/material/Tooltip";
import { CardHeader, Avatar} from "@mui/material";
import Grid from "@material-ui/core/Grid";
import * as utils from "../../environments/environment";
import "./Header.css";
import logo from "../../assets/askDaimler.png";
import Dashboard from "../../containers/dashboard/Dashboard";
import SearchResult from "../../containers/searchResult/searchResult";
import Community from "../../containers/community/community";
import { Redirect } from "react-router-dom";
import { red } from "@mui/material/colors";
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import { useHistory, withRouter } from "react-router-dom";
import InfoIcon from '@mui/icons-material/Info';

const StyledLink = styled(Link)`
    text-decoration: none;

    &:focus,
    &:hover,
    &:visited,
    &:link,
    &:active {
        text-decoration: none;
    }
`;

const Search = styled("div")(({ theme }) => ({
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
        marginLeft: theme.spacing(3),
        width: "auto",
    },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create("width"),
        width: "100%",
        [theme.breakpoints.up("md")]: {
            width: "20ch",
        },
    },
}));

export function PrimarySearchAppBar({ setSearchData, currentUserChangeUpdate }) {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
    var profileImage, profileName, searchedValue;
    const baseURL = utils.baseURL;

    const isMenuOpen = Boolean(anchorEl);
    const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);
    
    const [usersList, setUsersList] = React.useState([]);
    const [currentUser, setCurrentUser] = React.useState(0);

    const onCurrentUserChange = (event) => {
        setCurrentUser(event.target.value);
        currentUserChangeUpdate(event.target.value)
    };

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMobileMenuClose = () => {
        setMobileMoreAnchorEl(null);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    };

    const handleMobileMenuOpen = (event) => {
        setMobileMoreAnchorEl(event.currentTarget);
    };

    let history = useHistory();
    const searchOnKeyPress = (event, data) => {
        data = event.target.value;

        if (data && event.keyCode === 13) {
            localStorage.removeItem("count");
            history.push("/searchresult");
            setSearchData(data);
            event.target.value = "";
        }
    };

    const getUsersList = (tabIndex) => {
        fetch(baseURL + "users")
            .then((response) => response.json())
            .then((data) => {
                setUsersList(data);
                setCurrentUser(data[2].userId);
                currentUserChangeUpdate(data[2].userId)
            });
    };

    useEffect(() => {
        getUsersList();
    }, []);

    const displayProfileImage = () => {
        profileImage =
            "https://pbs.twimg.com/profile_images/429442426038538240/6Ac9kykG_400x400.jpeg";
        profileName = "Nav Pallav";
    };

    const menuId = "primary-search-account-menu";
    const renderMenu = (
        <Menu
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            id={menuId}
            keepMounted
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            open={isMenuOpen}
            onClose={handleMenuClose}
        >
            <Link to='/user' className='text-link'>
                <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            </Link>
            <MenuItem onClick={handleMenuClose}>My account</MenuItem>
        </Menu>
    );

    const mobileMenuId = "primary-search-account-menu-mobile";
    const renderMobileMenu = (
        <Menu
            anchorEl={mobileMoreAnchorEl}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            id={mobileMenuId}
            keepMounted
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            open={isMobileMenuOpen}
            onClose={handleMobileMenuClose}
        >
            <MenuItem>
                <IconButton
                    size='large'
                    aria-label='show 17 new notifications'
                    color='inherit'
                >
                    <Badge badgeContent={5} color='error'>
                        <MilitaryTechSharpIcon />
                    </Badge>
                </IconButton>
                <p>Reputations</p>
            </MenuItem>

            <Link to='/notification' className='text-link'>
                <MenuItem>
                    <IconButton
                        size='large'
                        aria-label='show 17 new notifications'
                        color='inherit'
                    >
                        <Badge badgeContent={5} color='error'>
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>
                    <p>Notifications</p>
                </MenuItem>
            </Link>

            <MenuItem>
                <IconButton
                    size='large'
                    aria-label='show 17 new notifications'
                    color='inherit'
                >
                    <Badge color='error'>
                        <ContactSupportSharpIcon />
                    </Badge>
                </IconButton>
                <p>Help</p>
            </MenuItem>

            <Link to='/daimlersites' className='text-link'>
                <MenuItem>
                    <IconButton
                        size='large'
                        aria-label='show 17 new notifications'
                        color='inherit'
                    >
                        <Badge color='error'>
                            <FeaturedPlayListSharpIcon />
                        </Badge>
                    </IconButton>
                    <p>Daimler Sites</p>
                </MenuItem>
            </Link>

            <Link to='/aboutUs' className='text-link'>
                <MenuItem>
                    <IconButton
                        size='large'
                        aria-label='show 17 new notifications'
                        color='inherit'
                    >
                        <Badge color='error'>
                            <InfoIcon />
                        </Badge>
                    </IconButton>
                    <p>About Us</p>
                </MenuItem>
            </Link>

            <MenuItem onClick={handleProfileMenuOpen}>
                <IconButton
                    size='large'
                    aria-label='account of current user'
                    aria-controls='primary-search-account-menu'
                    aria-haspopup='true'
                    color='inherit'
                >
                    <AccountCircle />
                </IconButton>
                <p>Profile</p>
            </MenuItem>
        </Menu>
    );

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position='static'>
                <Toolbar>
                    <Grid container style={{ margin: "0px" }} spacing={3}>
                        <Grid style={{ padding: "0px" }} item xs={1} md={2}>
                            <Link to='/' className='text-link'>
                                <Box
                                    component='div'
                                    className='logo-box'
                                    sx={{ display: "inline-block" }}
                                >
                                    <img
                                        src={logo}
                                        loading='lazy'
                                        sx={{ mr: 2 }}
                                        className='logo_img'
                                    />
                                </Box>
                                <Box
                                    component='div'
                                    className='site-name'
                                    sx={{ display: "inline-block" }}
                                >
                                    <Typography
                                        variant='h6'
                                        sx={{
                                            display: {
                                                xs: "none",
                                                sm: "block",
                                            },
                                        }}
                                    >
                                        Ask.Com
                                    </Typography>
                                </Box>
                            </Link>
                        </Grid>
                        <Grid
                            style={{ padding: "1% 8% 0px" }}
                            item
                            xs={10}
                            md={7}
                        >
                            <Search>
                                <SearchIconWrapper id='searchButton'>
                                    <SearchIcon />
                                </SearchIconWrapper>
                                <StyledInputBase
                                    placeholder='Search…'
                                    inputProps={{ "aria-label": "search" }}
                                    id='searchInput'
                                    style={{width:"50ch"}}
                                    onKeyDown={searchOnKeyPress}
                                />
                            </Search>
                        </Grid>
                        <Grid
                            style={{ padding: "0px 10px" }}
                            item
                            xs={1}
                            md={3}
                        >
                            <Box sx={{ flexGrow: 1 }} />
                            <Box className="right-menu" sx={{ display: { xs: "none", md: "flex" } }}>
                                
                                <IconButton>
                                  <Select
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select"
                                    value={currentUser}
                                    onChange={onCurrentUserChange}
                                    >
                                        {usersList.map((user, i) => {
                                            return <MenuItem value={user.userId}> {user.firstName} {user.lastName} </MenuItem>
                                        })}
                                        
                                    </Select>
                                </IconButton>

                                <IconButton
                                    size='large'
                                    aria-label='show repuatations'
                                    color='inherit'
                                >
                                    <Tooltip title='5 Reputations'>
                                        <Badge color='error'>
                                            <MilitaryTechSharpIcon />
                                        </Badge>
                                    </Tooltip>
                                </IconButton>

                                <Link to='/notification' className='text-link'>
                                    <IconButton
                                        size='large'
                                        aria-label='show 17 new notifications'
                                        color='inherit'
                                    >
                                        <Tooltip title='Notifications'>
                                            <Badge
                                                color='error'
                                                badgeContent={5}
                                            >
                                                <NotificationsIcon />
                                            </Badge>
                                        </Tooltip>
                                    </IconButton>
                                </Link>
                                {/* <IconButton
                                    size='large'
                                    aria-label='show 17 new notifications'
                                    color='inherit'
                                >
                                    <Tooltip title='Contact: askdaimler@gmail.com'>
                                        <Badge color='error'>
                                            <ContactSupportSharpIcon />
                                        </Badge>
                                    </Tooltip>
                                </IconButton> */}
                                <Link to='/daimlersites' className='text-link'>
                                    <IconButton
                                        size='large'
                                        aria-label='show 17 new notifications'
                                        color='inherit'
                                    >
                                        <Tooltip title='Sites list'>
                                            <Badge color='error'>
                                                <FeaturedPlayListSharpIcon />
                                            </Badge>
                                        </Tooltip>
                                    </IconButton>
                                </Link>
                            </Box>
                            <Box sx={{ display: { xs: "flex", md: "none" } }}>
                                <IconButton
                                    size='large'
                                    aria-label='show more'
                                    aria-controls={mobileMenuId}
                                    aria-haspopup='true'
                                    onClick={handleMobileMenuOpen}
                                    color='inherit'
                                >
                                    <MoreIcon />
                                </IconButton>
                            </Box>
                        </Grid>
                    </Grid>
                </Toolbar>
            </AppBar>
            {renderMobileMenu}
            {renderMenu}
        </Box>
    );
}

export default withRouter(PrimarySearchAppBar);
