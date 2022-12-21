/** @format */

import React from "react";
import "./userProfile.css";
import CakeIcon from '@mui/icons-material/Cake';
import QueryBuilderIcon from '@mui/icons-material/QueryBuilder';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import LocalPoliceIcon from '@mui/icons-material/LocalPolice';

class Community extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
        <div>
            <div className="padding_left_38">
                <AccountBoxIcon sx={{ fontSize: 200 }} className="icon_color"/>
            </div>
            <div className="text_centre">
                <div className="pdt_2">
                    <span><LocalPoliceIcon color="primary"/></span>
                    <span> Badges : Bronze</span>
                </div>

                <div className="pdt_2">
                    <span><QueryBuilderIcon color="primary"/></span>
                    <span> Last seen this week</span>
                </div>

                <div className="pdt_2">
                    <span><CakeIcon color="primary"/></span>
                    <span> Member for 5 years, 6 months.</span>
                </div>
    
            </div>            
        </div>
        )
    }
}

export default Community;
