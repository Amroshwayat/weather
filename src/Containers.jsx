import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Button from "@mui/material/Button";
import { useEffect } from "react";
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import { useTranslation } from "react-i18next";
import "moment/min/locales";
import moment from "moment";
moment.locale("ar");
export default function Containers(props) {
  const [lan, setLan] = React.useState("ar");
  const { t, i18n } = useTranslation();
  const [time, setTime] = React.useState("");
  useEffect(() => {
    const updateTime = () => {
      setTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    };

    updateTime(); // أول مرة
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    i18n.changeLanguage(lan);
  }, [lan]);
  return (
    <React.Fragment>
      <CssBaseline />

      <Container
        maxWidth="xlg"
        style={{
          backgroundColor: "#3c2a78ff",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "amro",
        }}
      >
        <div
          style={{
            backgroundColor: "#e0e0e0ff",
            minWidth: "40%",
          }}
        >
          <div
            style={{
              minWidth: "100%",

              display: "flex",
              marginTop: "10px",
            }}
          >
            <Button
              style={{ color: "black" }}
              onClick={() => {
                if (lan == "ar") {
                  setLan("en");
                  moment.locale("en");
                  setTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
                  props.dire("ltr");
                } else {
                  setLan("ar");
                  moment.locale("ar");
                  setTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
                  props.dire("rtl");
                }
              }}
            >
              {lan == "ar" ? "en" : "Ar"}
            </Button>
          </div>
          <div style={{ display: "flex", alignItems: "end", paddingRight: 20 }}>
            <h1 style={{ marginLeft: 40, marginRight: 40 }}>
              {t(props.name.names)}
            </h1>

            <h3 style={{ paddingLeft: 20, width: "100%" }}>{time}</h3>
          </div>
          <hr />
          <div>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  margin: 20,
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <h2>{props.name.temp} </h2>
                    {/*todo <img src={icon} alt="weather icon" /> */}
                  </div>
                  <h5>{t(props.name.des)}</h5>
                  <div style={{ display: "flex" }}>
                    {" "}
                    <h6>
                      {t("min")} :{props.name.small}
                    </h6>
                    <h6 style={{ marginInline: 5 }}>|</h6>{" "}
                    <h6>
                      {t("max")}:{props.name.larg}
                    </h6>{" "}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyItems: "center",
                  }}
                >
                  <img src={props.name.img} width={100} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </React.Fragment>
  );
}
