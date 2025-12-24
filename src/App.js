import logo from "./logo.svg";
import "./App.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Test from "./Test";
import Containers from "./Containers";
import axios from "axios";
import { useEffect, useState } from "react";

const theme = createTheme({
  h1: {
    fontFamily: "amro",
  },
});
function App() {
  const [dir, setDir] = useState("rtl");
  const [name, setName] = useState({
    temp: null,
    small: null,
    des: "",
    larg: null,
    img: "",
    names: "",
  });
  const dire = function (direc) {
    if (direc == "rtl") setDir("rtl");
    else setDir("ltr");
  };

  useEffect(() => {
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=32.3170796&lon=35.7298092&appid=6ca2a355a6fc00830ac68a37786d130b"
      )
      .then(function (response) {
        const temp = Math.round(response.data.main.temp - 273.15);
        const small = Math.round(response.data.main.temp_min - 273.15);
        const larg = Math.round(response.data.main.temp_max - 273.15);
        const names = response.data.name;
        const des = response.data.weather[0].description;
        const img = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}.png`;
        setName({
          temp,
          small: small,
          larg: larg,
          names: names,
          des: des,
          img: img,
        });
        console.log("ssss", des);
        console.log(response);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
  }, []);
  return (
    <div className="App" dir={dir}>
      <ThemeProvider theme={theme}>
        <Containers name={name} dire={dire} />
      </ThemeProvider>
    </div>
  );
}

export default App;
