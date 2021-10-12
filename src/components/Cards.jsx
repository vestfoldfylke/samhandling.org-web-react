import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { makeStyles,  } from "@material-ui/styles";
import { teamData as data } from '../teamdata/data'
import { Grid, Container } from '@mui/material';
import { Button } from '@mui/material';
import Modal from './Modal'

const useStyles = makeStyles(() => ({
    root: {
        flexGrow: 1,
    },
    style: {
        textAlign:'left',
        color: 'primary',
        boxShadow: "0 8px 40px -12px rgba(0,0,0,0.3)",
        "&:hover": {
        boxShadow: "0 16px 70px -12.125px rgba(0,0,0,0.3)"
        }
    }
  }));


export default function teamCards() {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const classes = useStyles()
    return(
    <Container>
        <Grid 
        container spacing={4} 
        marginTop={10} 
        marginBottom={10} 
        justifyContent="center" 
        alignContent="center" 
        className={classes.root}>
            {data.values.map((elem) => (
                <Grid 
                item xs={12} 
                sm={6} 
                md={4} 
                xl={3} 
                key={data.id.indexOf(elem)}>
                    <Card 
                    sx={{ maxWidth: 345 }} 
                    className = {classes.style} >
                        <CardMedia
                        component="img"
                        alt="placeholdeIMG"
                        image = { elem.teambilde }
                        >
                        </CardMedia>
                        <CardContent>
                        <Typography 
                        gutterBottom variant="h5" 
                        component="div" 
                        justifyItems="left" 
                        color="text.primary"> 
                            { elem.teamnavn }
                        </Typography>
                        <Typography 
                        variant="body2" 
                        color="text.secondary" >
                            { elem.teaminfo }
                        </Typography>
                        <Typography>
                            { elem.key }
                        </Typography>
                        </CardContent>
                        <CardActions>
                            <Button v
                            ariant="outlined" 
                            size="small">
                                <Modal>
                                    
                                </Modal>
                            </Button>
                        </CardActions>
                    </Card>
                </Grid>
            ))}
        </Grid>
    </Container>
    )
};

    