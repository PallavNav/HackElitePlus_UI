/** @format */

import React, { useState } from "react";
import { BrowserRouter as Router, Link, useLocation } from "react-router-dom";
import { styled } from "@mui/material/styles";
import { Tooltip } from "@mui/material";
import Grid from "@material-ui/core/Grid";
import Box from "@mui/material/Box";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { Container } from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardHeader from "@mui/material/CardHeader";
import Avatar from "@mui/material/Avatar";
import { red } from "@mui/material/colors";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./questionDetails.css";
import { useEffect } from "react";
import * as utils from "../../environments/environment";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { ToastContainer, toast } from "material-react-toastify";
import "material-react-toastify/dist/ReactToastify.css";
import Divider from "@mui/material/Divider";
import CheckIcon from "@mui/icons-material/Check";
import moment from "moment";
import ClearIcon from "@mui/icons-material/Clear";
import Highlight from "react-highlight";

const baseURL = utils.baseURL;
let isAnswerAvailable = true;
let answerData;

export default function QuestionDetails({ currentUser, refreshSideContent }) {
    const [activeTab, setactiveTab] = useState(0);
    const [questionDetailsData, setQuestionDetails] = useState();

    const handleChange = (event, newValue) => {
        setactiveTab(newValue);
    };

    let location, queryParam;

    location = useLocation();
    queryParam = location.pathname.split("/");

    const questionDetails = (data) => {
        const postQuestionRequest = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        };

        let questioDetailsURL;
        !data
            ? (questioDetailsURL = baseURL + "question/" + queryParam[2])
            : (questioDetailsURL =
                  baseURL + "question/" + queryParam[2] + "/refresh");

        fetch(questioDetailsURL)
            .then((response) => response.json())
            .then((data) => {
                if (data && data.totalAnswer === 0) {
                    isAnswerAvailable = false;
                }
                setQuestionDetails(data);
            });
    };

    useEffect(() => {
        questionDetails();
    }, []);

    return (
        <div>
            {questionDetailsData && (
                <Child
                    questionDetailsData={questionDetailsData}
                    loadQuestionDetails={questionDetails}
                    currentUser={currentUser}
                    refreshSideContent={refreshSideContent}
                />
            )}
        </div>
    );
}

function Child({ questionDetailsData, loadQuestionDetails, currentUser, refreshSideContent }) {
    let location, queryParam;

    if(questionDetailsData && questionDetailsData.id === "30") {

    }
    location = useLocation();
    queryParam = location.pathname.split("/");
    const [isFormError, showError] = useState(false);
    const onChangeRTEQuestionBody = (data) => {
        answerDetails.body = data;
    };

    const questionUpDownVote = (id, action) => {
        let request = {
            questionId: null,
            answerId: id,
            userId: currentUser,
        };
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(request),
        };
        fetch(baseURL + action, requestOptions).then(
            (response) => {
                loadQuestionDetails("onlyRefresh");
            },
            (error) => {
                toast.error("You vote is already casted.", {
                    position: "top-right",
                    autoClose: false,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
            }
        );
    };

    const displayProfileShortName = (data) => {
        let nameShortsToDisplayed = data.split(" ");

        for (let index = 0; index < nameShortsToDisplayed.length; index++) {
            nameShortsToDisplayed[index] = nameShortsToDisplayed[index].slice(
                0,
                1
            );
        }

        nameShortsToDisplayed =
            nameShortsToDisplayed[0] + nameShortsToDisplayed[1];
        return nameShortsToDisplayed;
    };

    const formatCodeSnippet = (data) => {
        return {__html: data};
    };

    const codeFormatting = (data) => {
        return <div dangerouslySetInnerHTML={formatCodeSnippet(data)} />;
    }


    const prepareQuestionCard = () => {
        let answerCards = [];

        questionDetailsData.answers.map((answer) => {
            answerCards.push(
                <Card
                    style={{
                        boxShadow: "none",
                        marginBottom: "4px",
                        padding: "25px",
                        borderRadius: "0px",
                    }}
                    sx={{ minWidth: 275 }}
                    className={
                        answer.votes <= -3 ? "invalid_answer_content" : null
                    }
                >
                    <Box style={{ display: "flex" }} component='div'>
                        <CardHeader
                            avatar={
                                <Avatar
                                    style={{ marginRight: "7px" }}
                                    sx={{ bgcolor: red[500] }}
                                    aria-label='recipe'
                                >
                                    {displayProfileShortName(
                                        answer.answeredBy.shortId
                                    )}
                                </Avatar>
                            }
                            style={{ padding: "0px", width: "50%" }}
                            title={answer.answeredBy.shortId}
                            subheader={moment(answer.answeredOn).format(
                                "DD.MM.YYYY"
                            )}
                        />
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
                                        <Tooltip title='It is useful and clear'>
                                            <ArrowDropUpIcon
                                                className='vote-icon'
                                                onClick={() =>
                                                    questionUpDownVote(
                                                        answer.id,
                                                        "upVote"
                                                    )
                                                }
                                                style={{ fontSize: "35px" }}
                                            />
                                        </Tooltip>
                                        <Typography
                                            style={{
                                                margin: 0,
                                                textAlign: "center",
                                            }}
                                        >
                                            {answer.votes}
                                        </Typography>
                                        <Tooltip title='It is unclear or not useful'>
                                            <ArrowDropDownIcon
                                                title='It is unclear or not useful'
                                                className='vote-icon'
                                                onClick={() =>
                                                    questionUpDownVote(
                                                        answer.id,
                                                        "downVote"
                                                    )
                                                }
                                                style={{
                                                    margin: "0px",
                                                    fontSize: "35px",
                                                }}
                                            />
                                        </Tooltip>
                                        {answer.votes >= 3 && (
                                            <CheckIcon
                                                color='success'
                                                className='check_mark'
                                            />
                                        )}
                                        {answer.votes <= -3 && (
                                            <ClearIcon className='invalidate_answer' />
                                        )}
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
                                    style={{ padding: "10px 0px 20px 0px" }}
                                    variant='body2'
                                    color='text.secondary'
                                    dangerouslySetInnerHTML={{
                                        __html: answer.description,
                                    }}
                                ></Typography>
                                {answer.votes >= 0 && (<Box
                                    component='span'
                                >       
                                    <Tooltip title='In Progress' placement="top-start">             
                                        <Button
                                            style={{
                                                float: "right",
                                                fontSize: "10px",
                                            }}
                                            color='success'
                                            variant='contained'
                                        >
                                            Add Comment
                                        </Button>
                                    </Tooltip>
                                </Box>)}
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            );
        });

        return answerCards;
    };

    const answerDetails = {
        body: "",
        error: "",
    };

    const handleValidation = (data) => {
        let formIsValid = true;

        //Body
        if (!data.body) {
            formIsValid = false;
        }
        return formIsValid;
    };

    const postAnswer = () => {
        if (handleValidation(answerDetails)) {
            postYourAnswer(answerDetails);
        } else {
            showError(!isFormError);
            toast.error("Please fill the mandatory information.", {
                position: "top-right",
                autoClose: false,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    };

    const postYourAnswer = (data) => {
        const postQuestionRequest = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                description: data.body,
                userId: currentUser,
                status: "active",
                imageURL: "",
                questionId: queryParam[2],
            }),
        };

        fetch(baseURL + `postAnswer`, postQuestionRequest, { mode: "cors" })
            .then((response) => {
                answerData = "";
                toast.success("Successfully saved", {
                    position: "top-right",
                    autoClose: false,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                refreshSideContent();
                loadQuestionDetails("onlyRefresh");
            })
            .catch((error) => {
                console.log("Error");
            });
    };

    return (
        <Container style={{ padding: "0px", backgroundColor: "#F2F2F2" }}>
            <Card
                style={{
                    boxShadow: "none",
                    marginBottom: "4px",
                    padding: "25px",
                    borderRadius: "0px",
                }}
                sx={{ minWidth: 275 }}
            >
                <ToastContainer />
                <CardContent style={{ padding: "0px" }}>
                    <Grid style={{ padding: "0px" }} item xs={11} md={11}>
                        <Typography
                            style={{ padding: "10px 0px 20px 0px" }}
                            variant='body2'
                            color='text.secondary'
                        >
                            <h1>{questionDetailsData.title}</h1>

                            <span>
                                <span>Status:</span>
                                <span className='pd_l2'>
                                    {questionDetailsData.status}
                                </span>
                            </span>
                            <span className='pd_l5'>
                                <span>Viewed:</span>
                                <span className='pd_l2'>
                                    {questionDetailsData.views}
                                </span>
                            </span>
                        </Typography>
                        <Divider />
                        {questionDetailsData && (questionDetailsData.id !== 30) && (<Typography
                            style={{ padding: "10px 0px 20px 0px" }}
                            variant='body2'
                            color='text.secondary'
                            dangerouslySetInnerHTML={{
                                __html: questionDetailsData.description,
                            }}
                        ></Typography>)}

                        {questionDetailsData && (questionDetailsData.id === 30) && (
                            <Highlight>{codeFormatting(questionDetailsData.description)}</Highlight>
                        )}

                        <Box style={{ display: "flex" }} component='div'>
                            <CardHeader
                                avatar={
                                    <Avatar
                                        style={{ marginRight: "7px" }}
                                        sx={{ bgcolor: red[500] }}
                                        aria-label='recipe'
                                    >
                                        {displayProfileShortName(
                                            questionDetailsData.postedBY.shortId
                                        )}
                                    </Avatar>
                                }
                                style={{
                                    padding: "0px",
                                    width: "50%",
                                    float: "right",
                                }}
                                title={questionDetailsData.postedBY.shortId}
                                subheader={moment(
                                    questionDetailsData.postedOn
                                ).format("DD.MM.YYYY")}
                            />
                            <Stack
                                style={{ padding: "0px", width: "30%" }}
                                direction='row'
                                spacing={1}
                            >
                                <span className='in-text'> In: </span>

                                {questionDetailsData.questionTags.map(
                                    (item) => (
                                        <Chip
                                            label={item.tagName}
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
                                                float: "right",
                                            }}
                                        />
                                    )
                                )}
                            </Stack>
                        </Box>
                    </Grid>
                </CardContent>
            </Card>

            {questionDetailsData.answers.length > 0 && (
                <Card
                    style={{
                        boxShadow: "none",
                        marginBottom: "4px",
                        paddingLeft: "25px",
                        borderRadius: "0px",
                    }}
                    sx={{ minWidth: 275 }}
                >
                    <CardContent style={{ padding: "0px" }}>
                        <Typography variant='body2' color='text.secondary'>
                            <h3>{questionDetailsData.totalAnswer} Answers</h3>
                        </Typography>
                    </CardContent>
                </Card>
            )}

            {questionDetailsData.answers.length === 0 && (
                <Card
                    style={{
                        boxShadow: "none",
                        marginBottom: "4px",
                        paddingLeft: "25px",
                        borderRadius: "0px",
                    }}
                    sx={{ minWidth: 275 }}
                >
                    <CardContent style={{ padding: "0px" }}>
                        <Typography variant='body2' color='text.secondary'>
                            <h4>
                                <div>No answers yet.</div>
                                <div>Be the first one to answer.</div>
                                <div>
                                    <h5>
                                        Know someone who can answer? Share a
                                        link to this question via email,
                                        Twitter, or Facebook.
                                    </h5>
                                </div>
                            </h4>
                        </Typography>
                    </CardContent>
                </Card>
            )}

            <Box component='div'>{prepareQuestionCard()}</Box>

            <Box
                component='div'
                style={{
                    padding: "25px",
                    backgroundColor: "#fff",
                }}
            >
                <Typography className='pd_2'>Your Answer</Typography>
                <div className={isFormError ? "error_outline" : ""}>
                    <ReactQuill
                        placeholder='Enter your answer here.'
                        theme='snow'
                        value={answerData || ""}
                        onChange={onChangeRTEQuestionBody}
                    />
                </div>

                <Button
                    variant='contained'
                    className='mgt_2'
                    onClick={() => postAnswer()}
                >
                    Post Your Answer
                </Button>
            </Box>
        </Container>
    );
}
