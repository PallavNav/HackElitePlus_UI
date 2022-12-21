import React from "react";
import ReactDOM from "react-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import MUIRichTextEditor from "mui-rte";

const save = (data) => {
  console.log(data);
};

const myTheme = createTheme({
  // Set up your custom MUI theme here
});

ReactDOM.render(
  <ThemeProvider theme={myTheme}>
    <MUIRichTextEditor
      label="Type something here..."
      onSave={save}
      inlineToolbar={true}
    />
  </ThemeProvider>,
  document.getElementById("root")
);