/** @format */

import React, { useState, useEffect, useContext, useCallback  } from "react";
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
import * as utils from "../../environments/environment";
import "./searchResult.css";
import { useHistory, withRouter } from "react-router-dom";

const baseURL = utils.baseURL;
let questionCards = [];

export default function SearchResult({ searchData }) {
    const [questionsList, setQuestionsList] = useState([]);
    const onChangeOfSearchData = React.createContext(searchData);
    const newSearchData = useContext(onChangeOfSearchData);
    let searchCount = 0;
    let getCount =  localStorage.getItem("count", searchCount);
    let history = useHistory();

    if(newSearchData && (newSearchData.length > 0) && (!getCount)) {
        searchCount = searchCount + 1;
        localStorage.setItem("count", searchCount);
        searchContent(searchData);
    }
    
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
        });
    }

    function searchContent (searchData)  {

        if(searchData && (searchData.length > 0)) {
            const postSearchRequest = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: searchData,
            };
    
            fetch(baseURL + "/dashboard/search", postSearchRequest, {
                mode: "cors",
            })
                .then((response) => response.json())
                .then((data) => {
                    console.log(data);
                    if(data) {
                        setQuestionsList(data);
                        console.log(questionsList);
                    }else {
                        questionCards = []; 
                    }
                    
                })
                .catch((error) => {
                    console.log(error);
                });
        }else {
            history.push("/");
        }
        
    }

    useEffect(() => {
        localStorage.removeItem("count");
        searchContent(searchData);
    }, []);

    useCallback(
        () => {
            searchContent(searchData);
        },
        [],
      );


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
                                        <Tooltip title=''>
                                            <ArrowDropUpIcon
                                                className='vote-icon_search'
                                                disabled="true"
                                                style={{ fontSize: "35px" }}
                                            />
                                        </Tooltip>
                                        <Typography
                                            style={{
                                                margin: 0,
                                                textAlign: "center",
                                                color: "lightgray"
                                            }}
                                        >
                                            {question.votes | 0}
                                        </Typography>
                                        <Tooltip title=''>
                                            <ArrowDropDownIcon
                                                title=''
                                                className='vote-icon_search'
                                                disabled="true"
                                                style={{
                                                    margin: "0px",
                                                    fontSize: "35px",
                                                }}
                                            />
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
                                <Typography
                                    style={{ padding: "10px 0px 20px 0px" }}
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

        if (!questionCards.length) {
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
                            <h4>No records found.</h4>
                        </Typography>
                    </CardContent>
                </Card>
            );
        }

        return questionCards;
    };

    return (
        <Container style={{ padding: "0px", backgroundColor: "#F2F2F2" }}>
            <Box component='div'>{prepareQuestionCard()}</Box>
        </Container>
    );
}
