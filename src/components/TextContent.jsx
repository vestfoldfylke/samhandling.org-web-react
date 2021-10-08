import { Container, Typography, Button } from "@mui/material";
import React from "react";
import samhandlingfil from '../downloads/Samhandling-Partner.zip'

import DownloadIcon from '@mui/icons-material/Download';
import LinkIcon from '@mui/icons-material/Link';


function TextContent() {
    return (
    <div className="text-container">
        <Container>
        <Typography>
            <h2 className="h2-style">
                Velkommen til vår fylkeskommunale samarbeidsarena
            </h2>
        </Typography>
        <Typography>
            <h8>På denne siden finner du blant annet informasjon om tilganger, 
            script og dokumentasjon på oppsett som er nødvendig for å ta i bruk 
            samarbeidsarenaen som er etablert i Microsoft Teams. 
            <br/>
            <br/>
            Herfra kan du klikke deg videre til Microsoft Teams. 
            <br/>
            <div className="button-style">
                <Button variant="contained" 
                href="https://teams.microsoft.com/_?tenantId=6040df17-d955-4746-ab23-4ba0356ea022"
                >
                <LinkIcon/> 
                Link til Teams 
                </Button>
            </div>
            <br/>
            Mangler du tilgang? Da kan du kontakte IT-funksjonen i din i egen fylkeskommune.
            <br/>
            <br/>
            Last ned script og dokumentasjon for førstegangsoppsett. 
            Det er IT-funksjonen i hver enkelt fylkeskommune som står for oppsettet i samarbeid med Vestfold og Telemark fylkeskommune.  
            Oppsettet gjør det mulig for hver enkelt fylkeskommune å selv administrere hvem som gis tilgang til 
            Teamene som ligger på vår felles samarbeidsarena.
            For å laste ned script og dokumentasjon trykker du på knappen nedenfor.
            </h8>
            </Typography>
            <div className="button-style"> 
                <Button variant="contained" href={samhandlingfil} download>
                    <DownloadIcon/>
                    Last ned fil
                    </Button>
            </div>
        </Container>
    </div>
    )
}

export default TextContent;