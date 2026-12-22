"use client";

import IpipForm from "../../IpipForm";
import { items } from "../instrument";
import Report from "./Report";

export default function Questionnaire() {
  return <IpipForm items={items} render={props => <Report {...props} />} />;
}
