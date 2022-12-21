/** @format */

import React from "react";
import { BrowserRouter as Router, Link } from "react-router-dom";
import "./daimlerSites.css";
import CakeIcon from "@mui/icons-material/Cake";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import daimlerImage from '../../assets/cars.png';

class DaimlerSites extends React.Component {
    constructor(props) {
        super(props);

        this.listOFDaimlerSites = [
            {
                label: "MBRDI Information Office",
                link: "https://mbrdi-io.inedc.corpintra.net/",
            },
            {
                label: "Taleo",
                link: "https://tas-daimler.taleo.net/careersection/in/mysubmissions.ftl?lang=en",
            },
            {
                label: "Concur",
                link: "https://www.concursolutions.com/",
            },
            {
                label: "IT SHOP",
                link: "https://itshop.app.corpintra.net/itshop/home",
            },
            {
                label: "MORE",
                link: "https://core.octanner.io/sso/legacy/consent/0d8ff669-cfef-40c0-a07a-e17831fd1223",
            },
            {
                label: "HRWT",
                link: "https://dhrwt.es.corpintra.net/psc/ps/EMPLOYEE/HRMS/c/TL_EMPLOYEE_FL.TL_ENTER_TIME_FLU.GBL",
            },
            {
                label: "IUHD Operations",
                link: "https://team.sp.wp.corpintra.net/sites/00548/i-UHD/SitePages/Home.aspx",
            },
            {
                label: "Facto HR",
                link: "https://mercedesbenz.versionsystems.com/ESSLogin",
            },
            {
                label: "Social Intranet",
                link: "https://social.cloud.corpintra.net/login.jspa?referer=%252Findex.jspa",
            },
        ];
    }

    render() {
        return (
            <div>
                <div >
                     <img src={daimlerImage} alt="Form Community" className="centre"/>
                </div>
                <div>
                    <div className='pdt_2'>
                        <TableContainer component={Paper}>
                            <Table
                                sx={{ minWidth: 650 }}
                                size='small'
                                aria-label='a dense table'
                            >
                                <TableBody>
                                    {this.listOFDaimlerSites.map((row) => (
                                        <TableRow
                                            key={row.name}
                                            sx={{
                                                "&:last-child td, &:last-child th":
                                                    { border: 0 },
                                            }}
                                        >
                                            <TableCell
                                                component='th'
                                                scope='row'
                                                className="link"
                                            >
                                                {row.label}
                                            </TableCell>
                                            <TableCell align='right'>
                                                <a href={row.link} className="link" target="_blank">Click Here</a>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </div>
                </div>
            </div>
        );
    }
}

export default DaimlerSites;
