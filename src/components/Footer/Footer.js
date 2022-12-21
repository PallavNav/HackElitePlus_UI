import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function StickyFooter() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      
      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          mt: 'auto',
          backgroundColor: "#000",
          color:"#fff"
        }}
        style={{margin:'0px', left: '0',bottom: '0', width:"100%"}}
      >
        <Typography variant="body2" style={{textAlign:"center"}} color="#fff">
          {'Copyright © '}
            Ask.Com
          {' '}
          {new Date().getFullYear()}
          {'.'}
          All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}