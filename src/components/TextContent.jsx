import { Container, Typography } from "@mui/material";
import React from "react";
import samhandlingfil from '../downloads/Samhandling-Partner.zip'

function TextContent() {
    return (
    <div className="text-container">
        <Container>
        <Typography>
            <h4>Klikk <a href="https://teams.microsoft.com/_?tenantId=6040df17-d955-4746-ab23-4ba0356ea022"> her </a>for å komme inn på felles samhandlingsplattform i TEAMS</h4>
        </Typography>
        <Typography>
            Dersom du mangler tilgang, ta kontakt med IT-funksjonen i egen fylkeskommune. 
            <br/>
            <br/>
            Hvis du ikke er ansatt i en fylkeskommune må tilgang bestilles via servicedesken i Vestfold og Telemark fylkeskommune. <a href="mailto:servicedesk@vtfk.no"> servicedesk@vtfk.no </a>
            <br/>
            <br/>
            Script og dokumentasjon for førstegangs oppsett finner du <a href={samhandlingfil} download> her</a>.
            IT-funksjonen i hver enkelt fylkeskommune står for oppsettet i samarbeid med Vestfold og Telemark fylkeskommune.
        </Typography>
        </Container>
    </div>
    )
}

export default TextContent;