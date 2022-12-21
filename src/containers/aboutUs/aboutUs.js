/** @format */

import React from "react";
import { BrowserRouter as Router, Link  } from 'react-router-dom';
import "./aboutUs.css";
import communityImage from '../../assets/askDaimler.png';

class Community extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
        <div style={{padding:'15px'}}>
            <div>
                <img src={communityImage} alt="Form Community" className="centre"/>
            </div>
            <div>
                <h2 className="pdf_2">About Us</h2>
                <span style={{display: 'inline-block', padding:'0px 20px'}}>
                Ask.Com is a question and answer website for professionals and enthusiasts. It will feature questions and answers on a wide range of topics in computer programming, general organization discussions and other interesting topics. The application will serve as a platform for users to ask and answer questions. Through membership and active participation, user search and can vote questions and answers up or down like Stack Overflow. We at Ask.Com will provide a secure environment to the employees, to ask their questions and get an appropriate answer within the organization eliminating the risk to expose our problem to the outside world.
                </span>
            </div>
        </div>
        )
    }
}

export default Community;
