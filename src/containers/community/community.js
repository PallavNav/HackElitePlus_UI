/** @format */

import React from "react";
import { BrowserRouter as Router, Link  } from 'react-router-dom';
import "./community.css";
import communityImage from '../../assets/community.jpg';

class Community extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
        <div style={{padding:'20px'}}>
            <div>
                <img src={communityImage} alt="Form Community" className="centre"/>
            </div>
            <div>
                <h2 className="text_centre">Communities for your favorite technologies</h2>
                <span style={{display: 'inline-block', padding:'0px 20px'}}>Collectives™ helps you find trusted answers faster, engage with product experts, and share knowledge around the technologies you use most.</span>
            </div>
        </div>
        )
    }
}

export default Community;
