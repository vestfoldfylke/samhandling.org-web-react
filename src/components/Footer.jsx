import React from "react";
import { Grid, Box, Container, Typography } from '@mui/material';

import HomeIcon from "@material-ui/icons/Home";
import GroupIcon from "@material-ui/icons/Group";
import PersonIcon from "@material-ui/icons/Person";

function Footer() {
    return (
        <div className="footer-style">
            <Container>
                <Grid  container spacing={4} marginTop={5} justifyContent="center" alignContent="center" sx={{ flexGrow: 1 }}>
                    <Grid item={4}>
                        <HomeIcon />
                        <Typography>Footer</Typography>
                    </Grid>
                    <Grid item={4}>
                        <GroupIcon />
                        <Typography>Footer</Typography>
                    </Grid>
                        <Grid item={4}>
                        <PersonIcon />
                        <Typography>Footer</Typography>
                    </Grid>
                </Grid>
            </Container>
        </div>
    )
}

export default Footer;