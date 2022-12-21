/** @format */

import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Link } from "react-router-dom";

import Grid from "@material-ui/core/Grid";
import { Box, Container, Card, CardContent } from "@mui/material";
import { Button, Typography, CardHeader, Avatar } from "@mui/material";
import { Stack, Chip, Tabs, Tab, Tooltip } from "@mui/material";
import { red } from "@mui/material/colors";
import moment from "moment";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';

import * as utils from "../../environments/environment";
import "./Dashboard.css";

const baseURL = utils.baseURL;
let questionCards = [];

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState(0);
    const [questionsList, setQuestionsList] = useState([]);
    const [showLoader, setShowLoader] = useState(false);
    const TabsList = ["Recent", "Week", "Month", "Most Asked", "Unanswered"];
    const TabsApiNames = [
        "recent",
        "currentWeek",
        "currentMonth",
        "mostAsked",
        "unAnswered",
    ];

    function questionUpDownVote(id, action) {
        let request = {
            questionId: id,
            answerId: null,
        };
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(request),
        };
        fetch(baseURL + action, requestOptions).then((response) => {
            getQuestionsList(activeTab);
        });
    }

    const showLoaderAction = () => {
        setShowLoader(false);
    }

    const handleChange = (event, newValue) => {
        setActiveTab(newValue);
        getQuestionsList(newValue);
    };

    const getQuestionsList = (tabIndex) => {
        setShowLoader(true);
        fetch(baseURL + "dashboard/" + TabsApiNames[tabIndex])
            .then((response) => response.json())
            .then((data) => {
                setShowLoader(false);
                setQuestionsList(data);
            });
    };

    useEffect(() => {
        setShowLoader(true);
        setTimeout(() => {
            getQuestionsList(activeTab);
          }, 200);
    }, []);

    const prepareTabElement = () => {
        let TabsElement = [];

        TabsList.map((tab, i) => {
            TabsElement.push(
                <Tab key={i} style={{ padding: "30px 20px" }} label={tab} />
            );
        });
        return TabsElement;
    };

    const getTagsOfQuestion = (tags) => {
        let tagElement = [];
        if (tags && tags.length) {
            tags.map((tag, i) => {
                tagElement.push(
                    <Chip
                        label={tag.tagName}
                        size='small'
                        className='tag-label'
                        color='primary'
                        style={{
                            borderRadius: "2px",
                            padding: "1px 0px 0px",
                            fontSize: "10px",
                            display: "inline-block",
                            height: "15px",
                            marginTop: "5px",
                        }}
                    />
                );
            });
        }
        return tagElement;
    };

    const displayProfileShortName = (data) => {
        let fname, lname, nameShortsToDisplayed;
        fname = data.firstName.slice(0, 1);
        lname = data.lastName.slice(0, 1);
        
        nameShortsToDisplayed = fname + lname;
        return nameShortsToDisplayed;
    }

    const prepareQuestionCard = () => {
        questionCards = [];

        questionsList.map((question, i) => {
            questionCards.push(
                <Card
                    key={i}
                    style={{
                        boxShadow: "none",
                        marginBottom: "4px",
                        padding: "25px",
                        borderRadius: "0px",
                    }}
                    sx={{ minWidth: 275 }}
                >
                    <Box style={{ display: "flex" }} component='div'>
                        <CardHeader
                            avatar={
                                <Avatar
                                    alt={displayProfileShortName(question.user)}
                                    src='empty'
                                    style={{ marginRight: "7px" }}
                                    sx={{ bgcolor: red[500] }}
                                    aria-label='recipe'
                                >
                                    {displayProfileShortName(question.user)}
                                </Avatar>
                            }
                            style={{ padding: "0px", width: "50%" }}
                            title={
                                question.user.firstName +
                                " " +
                                question.user.lastName
                            }
                            subheader={moment(question.createdOn).format("DD.MM.YYYY")}
                        />
                        <Stack style={{ padding:'0px',width:'50%'}} direction="row" spacing={1}>
                            <span className="in-text"> In: </span>
                            { getTagsOfQuestion(question.tags)}
                        </Stack>
                    </Box>
                    
                    <CardContent style={{ padding: "0px" }}>
                        <Grid
                            container
                            style={{ margin: 0, width: "100%" }}
                            spacing={2}
                        >
                            <Grid style={{ padding: "0px" }} item xs={1} md={1}>
                                <Box
                                    style={{
                                        padding: "0px",
                                        paddingTop: "20px",
                                    }}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        pl: 1,
                                        pb: 1,
                                    }}
                                >
                                    <Stack spacing={3}>
                                        <Tooltip title='It is useful and clear' arrow>
                                            <div className="up-arrow-box">
                                            <ArrowDropUpIcon
                                                className='vote-icon'
                                                onClick={() =>
                                                    questionUpDownVote(
                                                        question.questionId,
                                                        "upVote"
                                                    )
                                                }
                                                style={{ fontSize: "35px" }}
                                            /></div>
                                        </Tooltip>
                                        <Typography
                                            style={{
                                                margin: 0,
                                                textAlign: "center",
                                            }}
                                        >
                                            {question.votes | 0}
                                        </Typography>
                                        <Tooltip title='It is unclear or not useful' arrow>
                                            <div className="down-arrow-box">
                                            <ArrowDropDownIcon
                                                title='It is unclear or not useful'
                                                className='vote-icon'
                                                onClick={() =>
                                                    questionUpDownVote(
                                                        question.questionId,
                                                        "downVote"
                                                    )
                                                }
                                                style={{
                                                    margin: "0px",
                                                    fontSize: "35px",
                                                }}
                                            /> </div>
                                        </Tooltip>
                                    </Stack>
                                    
                                </Box>
                                
                            </Grid>
                            <Grid
                                style={{ padding: "0px" }}
                                item
                                xs={11}
                                md={11}
                            >
                                <Link
                                    style={{ textDecoration: "none", color:"#000" }}
                                    to={
                                        "/questionDetails/" +
                                        question.questionId
                                    }
                                >
                                <Typography
                                    style={{
                                        fontWeight: "500",
                                        margin: "0px",
                                        paddingTop: "10px",
                                    }}
                                    gutterBottom
                                    variant='h6'
                                    component='div'
                                >
                                    {" "}
                                    {question.title}{" "}
                                </Typography>
                                </Link>
                                <Typography
                                    className="question-desc"
                                    style={{ padding: "10px 0px 0px 0px" }}
                                    variant='body2'
                                    color='text.secondary'
                                    dangerouslySetInnerHTML={{
                                        __html: question.description,
                                    }}
                                ></Typography>
                                <Box
                                    component='span'
                                    style={{
                                        backgroundColor: "#F5F5F5",
                                        display: "inherit",
                                        padding: "10px 15px",
                                        marginTop: "20px",
                                    }}
                                >
                                    <Link
                                        style={{ textDecoration: "none" }}
                                        to={
                                            "/questionDetails/" +
                                            question.questionId
                                        }
                                    >
                                        <Button
                                            style={{
                                                backgroundColor: "#fff",
                                                borderColor: "#cccc",
                                                color: "#000",
                                                opacity: "0.6",
                                                fontSize: "10px",
                                                marginRight: 10 + "px",
                                            }}
                                            variant='outlined'
                                            startIcon={<ChatBubbleIcon />}
                                        >
                                            {question.answerCount | 0} Answers
                                        </Button>
                                    </Link>
                                    <Link
                                        style={{ textDecoration: "none" }}
                                        to={
                                            "/questionDetails/" +
                                            question.questionId
                                        }
                                    >
                                        <Button
                                            style={{
                                                backgroundColor: "#fff",
                                                borderColor: "#cccc",
                                                color: "#000",
                                                opacity: "0.6",
                                                fontSize: "10px",
                                                marginRight: 10 + "px",
                                            }}
                                            variant='outlined'
                                            startIcon={<RemoveRedEyeIcon />}
                                        >
                                            {question.views | 0} Views
                                        </Button>
                                    </Link>
                                    <Link
                                        style={{ textDecoration: "none" }}
                                        to={
                                            "/questionDetails/" +
                                            question.questionId
                                        }
                                    >
                                        <Button
                                            style={{
                                                float: "right",
                                                fontSize: "10px",
                                            }}
                                            color='success'
                                            variant='contained'
                                        >
                                            Answer
                                        </Button>
                                    </Link>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            );
        });

        if (!questionCards.length && !showLoader) {
            questionCards.push(
                <Card
                    style={{
                        boxShadow: "none",
                        borderBottom: "2px solid rgb(242, 242, 242)",
                        borderRadius: "0px",
                        textAlign: "center",
                    }}
                >
                    <CardContent style={{ padding: "0px" }}>
                        <Typography variant='body2' color='text.secondary'>
                            <h4>No questions found with your currect filter</h4>
                        </Typography>
                    </CardContent>
                </Card>
            );
        }

        return questionCards;
    };

    return (
        <Container style={{ padding: "0px", backgroundColor: "#F2F2F2" }}>
            <Box
                component='div'
                style={{
                    padding: "0px",
                    backgroundColor: "#fff",
                    marginBottom: "4px",
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={handleChange}
                    variant='scrollable'
                    scrollButtons={false}
                    aria-label='scrollable prevent tabs example'
                >
                    {prepareTabElement()}
                </Tabs>
            </Box>

            <Box component='div'>
                <Backdrop
                    sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
                    open={showLoader}
                    onClick={showLoaderAction}
                >
                    <CircularProgress color="inherit" />
                </Backdrop>
                {prepareQuestionCard()}</Box>
        </Container>
    );
}
