/** @format */

import React from "react";
import { Container, Box } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Multiselect from "multiselect-react-dropdown";
import "./askQuestion.css";
import validator from "validator";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Redirect } from "react-router-dom";
import { ToastContainer, toast } from "material-react-toastify";
import "material-react-toastify/dist/ReactToastify.css";
import {
    BrowserRouter as Router,
    Link,
    useLocation,
    useHistory,
    Route,
} from "react-router-dom";
import { withRouter } from "react-router-dom";

const label = { inputProps: { "aria-label": "Checkbox demo" } };
const divStyle = "divMargin";
let takeAttachment = [];
const dropdown_syle = {
    optionContainer: { border: "2px solid" },
    chips: {
        background: "hsl(206deg 100% 40%)",
    },
    searchBox: {
        border: "none",
        fontSize: "10px",
        minHeight: "50px",
    },
    inputField: { margin: "5px" },
    option: { color: "blue" },
    searchWrapper: {
        border: "1px solid #ccc",
        borderRadius: "4px",
        padding: "5px",
        minHeight: "65px !important",
        position: "relative",
    },
};

const code = "let t = 0.5 * 5 * 4;";

class askQuestion extends React.Component {
    constructor(props) {
        super(props);

        this.showFormValidationError = false;
        this.showAskQuestionButton = true;
        this.state = {
            fields: {},
            errors: {},
            options: [
                { tags: "Javascript" },
                { tags: "General" },
                { tags: "IT Helpdesk" },
                { tags: "Java" },
                { tags: "Angular" },
                { tags: "Functional" },
                { tags: "React" },
                { tags: "Finance" },
                { tags: "Transport" },
                { tags: "Food" },
                { tags: "Typescript" },
                { tags: "Support" },
                { tags: "Others" },
            ],
            checkbox: false,
            richTextEditorQuestionBody: "",
            richTextEditorAttachedAnswerBody: "",
            questionTags: [],
            redirect: null,
            btnDisabled: false,
            uploadedFile: "",
        };
        this.onChangeRTEQuestionBody = this.onChangeRTEQuestionBody.bind(this);
        this.onChangeRTEAttachedAnswerBody =
            this.onChangeRTEAttachedAnswerBody.bind(this);
        this.onSelect = this.onSelect.bind(this);
        this.onRemove = this.onRemove.bind(this);
        this.manageAttachment = this.manageAttachment.bind(this);
    }

    handleValidation() {
        let fields = this.state.fields;
        let errors = {};
        let formIsValid = true;

        //Title
        if (!fields["title"]) {
            formIsValid = false;
            errors["title"] = "Cannot be empty";
        }

        //Body
        if (!this.state.richTextEditorQuestionBody) {
            formIsValid = false;
            errors["body"] = "Cannot be empty";
        }

        //Tags
        if (this.state.questionTags.length == 0) {
            formIsValid = false;
            errors["tags"] = "Cannot be empty";
            let multiSelectDropdown =
                document.getElementsByClassName("searchWrapper");
            multiSelectDropdown[0].className += "error_outline";
        }

        //Attached Answer
        if (this.state.checkbox) {
            if (!this.state.richTextEditorAttachedAnswerBody) {
                formIsValid = false;
                errors["attachedAnswer"] = "Cannot be empty";
            }
        }

        this.setState({ errors: errors });
        this.showFormValidationError = formIsValid;
        return formIsValid;
    }

    contactSubmit(e) {
        if (this.handleValidation()) {
            e.fields.questionBody = e.richTextEditorQuestionBody;
            e.fields.attachedAnswerBody = e.richTextEditorAttachedAnswerBody;
            e.fields.questionTags = e.questionTags;
            delete e.richTextEditorAttachedAnswerBody;
            delete e.richTextEditorQuestionBody;
            delete e.questionTags;
            this.saveQuestion(e);
        } else {
            toast.error("Please fill the mandatory information.", {
                position: "top-right",
                autoClose: false,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    }

    saveQuestion(data) {
        const postQuestionRequest = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: data.fields.title,
                description: data.fields.questionBody,
                included_answer_flag: data.fields.checkbox,
                included_answer: data.fields.attachedAnswerBody,
                expertMail: data.fields.experts,
                userId: this.props.currentUser,
                tags: data.fields.questionTags,
            }),
        };

        fetch(
            `http://localhost:8090/askDaimler/askQuestion`,
            postQuestionRequest,
            { mode: "cors" }
        )
            .then((response) => {})
            .then(
                toast.success("Successfully saved", {
                    position: "top-right",
                    autoClose: false,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                }),
                this.setState({ btnDisabled: true }),
                this.setState({ fields: "" }),
                this.setState({ questionTags: "" }),
                setTimeout(() => {
                    this.props.history.push("/");
                }, 2000),
                this.props.refreshSideContent()
            )
            .catch((error) => {
                this.state.btnDisabled = false;
                toast.error("different types");
            });
    }

    handleChange(field, e) {
        let fields = this.state.fields;
        fields[field] = e.target.value;
        this.setState({ fields, checked: !this.state.checked });
    }

    handleCheckbox(e) {
        this.setState({ checkbox: e.target.checked });
    }

    onChangeRTEQuestionBody(value) {
        this.setState({ richTextEditorQuestionBody: value });
    }

    onChangeRTEAttachedAnswerBody(value) {
        this.setState({ richTextEditorAttachedAnswerBody: value });
    }

    onSelect(selectedList, selectedItem) {
        let filterSelectedItems = [];
        selectedList.forEach((data) => {
            filterSelectedItems.push(data.tags);
        });
        this.setState({
            questionTags: filterSelectedItems,
        });
        console.log(this.state);
    }

    onRemove(selectedList, removedItem) {
        let filterRemovedItems = [];
        selectedList.forEach((data) => {
            filterRemovedItems.push(data.tags);
        });
        this.setState({
            questionTags: filterRemovedItems,
        });
        console.log(this.state);
    }

    onSearch(selectedList, removedItem) {}

    manageAttachment(data) {
        console.log(data);
        console.log(data.target.files[0]);
        let file = data.target.files[0];
        let reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = () => {
            this.setState({
                uploadedFile: reader.result,
            });
        };

        takeAttachment.push(data.target.files[0]);
    }

    render() {
        const hideOwnAnswerTextField = this.state.checkbox ? "" : "hidden";
        const validationForQuestionBody =
            this.state.errors && this.state.errors.body ? "error_outline" : "";
        const validationForAttachedAnswerBody =
            this.state.errors && this.state.errors.attachedAnswer
                ? "error_outline"
                : "";

        return (
            <Container style={{ padding: "20px" }}>
                <Box
                    component='form'
                    sx={{
                        "& .MuiTextField-root": { m: 2 },
                    }}
                    noValidate
                    autoComplete='off'
                >
                    <ToastContainer />
                    <div>
                        <div className={divStyle}>
                            <h3>Ask an internal question:</h3>
                        </div>
                        <TextField
                            className='txtfield_width'
                            error={this.state.errors["title"]}
                            required
                            id='outlined-required'
                            label='Tilte'
                            placeholder="e.g. Javascript array length returning zero even though it's the right value when I console.log the array?"
                            value={this.state.fields["title"]}
                            onChange={this.handleChange.bind(this, "title")}
                        />
                    </div>
                    <div id='rteditor'>
                        <ReactQuill
                            name='editor'
                            value={this.state.richTextEditorQuestionBody || ""}
                            onChange={this.onChangeRTEQuestionBody}
                            placeholder='Enter your question here.'
                            theme='snow'
                            className={validationForQuestionBody}
                        />
                    </div>
                    <div>
                        <Multiselect
                            options={this.state.options}
                            selectedValues={this.state.selectedValue} // to initialize it with something.
                            onSelect={this.onSelect}
                            onRemove={this.onRemove}
                            displayValue='tags'
                            placeholder='Maximum of 5 tags can be selected'
                            onSearch={this.onSearch}
                            selectionLimit='5'
                            emptyRecordMsg='Not such tags found.'
                            closeOnSelect='true'
                            hidePlaceholder='true'
                            keepSearchTerm='false'
                        />
                    </div>
                    <div>
                        <TextField
                            className='txtfield_width'
                            error={this.state.errors["experts"]}
                            label='Invite an expert you know to answer'
                            placeholder='e.g. (nav.pallav@daimler.com)'
                            onChange={this.handleChange.bind(this, "experts")}
                            value={this.state.fields["experts"]}
                        />
                    </div>
                    <div style={{ paddingLeft: "15px" }}>
                        <input
                            type='checkbox'
                            style={{ cursor: "pointer" }}
                            checked={this.state.checkbox}
                            onChange={this.handleCheckbox.bind(this)}
                        />
                        Answer your own question
                    </div>
                    <div className={hideOwnAnswerTextField} id='rteditor'>
                        <ReactQuill
                            value={
                                this.state.richTextEditorAttachedAnswerBody ||
                                ""
                            }
                            onChange={this.onChangeRTEAttachedAnswerBody}
                            placeholder='Enter your answer here.'
                            theme='snow'
                            className={validationForAttachedAnswerBody}
                        />
                    </div>
                    <div style={{ paddingLeft: "10px" }} className={divStyle}>
                        <Button
                            onClick={() => this.contactSubmit(this.state)}
                            variant='contained'
                            disabled={this.state.btnDisabled}
                        >
                            Submit Question
                        </Button>
                    </div>
                </Box>
            </Container>
        );
    }
}

export default withRouter(askQuestion);
