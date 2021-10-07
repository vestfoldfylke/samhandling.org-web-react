import React from "react";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import {  Typography } from "@mui/material";


export default function ScrollDialog( ) {
  const [open, setOpen] = React.useState(false);
  const [scroll, setScroll] = React.useState("paper");

  const handleClickOpen = (scrollType) => () => {
    setOpen(true);
    setScroll(scrollType);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const descriptionElementRef = React.useRef(null);
  React.useEffect(() => {
    if (open) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open]);
  
  return (
    <div>
      <Button size="small" color="Primary" onClick={handleClickOpen("paper")}>
        Les Mer
      </Button>
        <Dialog
            open={open}
            onClose={handleClose}
            scroll={scroll}
            aria-labelledby="scroll-dialog-title"
            aria-describedby="scroll-dialog-description"
            fullWidth="true"
            maxWidth="sm" // sm|md|lg|xl
        >
            <DialogTitle id="scroll-dialog-title">
                <Typography> Team Navn </Typography> 
            </DialogTitle>
            <DialogContent dividers={scroll === "paper"}>
            <DialogContentText
                id="scroll-dialog-description"
                ref={descriptionElementRef}
                tabIndex={-1}
            >
                <Typography>Utvidet info om teamet</Typography>
            </DialogContentText>
            </DialogContent>
            <DialogActions>
            <Button onClick={handleClose} color="primary" variant="outlined" size="small" >
                Exit
            </Button>
            </DialogActions>
        </Dialog>
    </div>
  );
}
